import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { handleGeminiSeoRequest } from "./server/geminiDriveSeo";
import { buildDynamicSitemapXml, buildSitemapIndexXml } from "./server/sitemap";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(self), browsing-topics=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://pagead2.googlesyndication.com https://*.googlesyndication.com https://www.googletagmanager.com https://www.google-analytics.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://*.adtrafficquality.google https://partner.googleadservices.com https://googleads.g.doubleclick.net https://*.doubleclick.net https://adservice.google.com https://fundingchoicesmessages.google.com https://www.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https://dfalphamyvdfewixrnju.supabase.co https://drive.google.com https://lh3.googleusercontent.com https://lh4.googleusercontent.com https://lh5.googleusercontent.com https://lh6.googleusercontent.com https://*.googleusercontent.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.doubleclick.net https://www.googletagmanager.com https://*.adtrafficquality.google https://*.google.com https://*.google.com.vn https://*.googleapis.com https://*.gstatic.com; media-src 'self' blob: https://drive.google.com https://*.googleusercontent.com; frame-src 'self' https://drive.google.com https://docs.google.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://googleads.g.doubleclick.net https://*.doubleclick.net https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://www.google.com https://*.google.com; connect-src 'self' https://dfalphamyvdfewixrnju.supabase.co wss://dfalphamyvdfewixrnju.supabase.co https://www.google-analytics.com https://www.googletagmanager.com https://analytics.google.com https://stats.g.doubleclick.net https://pagead2.googlesyndication.com https://*.googlesyndication.com https://googleads.g.doubleclick.net https://*.doubleclick.net https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://api.indexnow.org https://www.bing.com https://*.googleapis.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests;",
};

function applySecurityHeaders(res: Response): Response {
  const newHeaders = new Headers(res.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    if (!newHeaders.has(key)) {
      newHeaders.set(key, value);
    }
  }
  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers: newHeaders,
  });
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

function applyCacheHeaders(request: Request, res: Response): Response {
  if (request.method !== "GET" || res.status !== 200) {
    return res;
  }

  const url = new URL(request.url);
  const isSearch = /^\/search(\/|$)/.test(url.pathname);
  const isPrivate = /^\/(admin|seller-dashboard|seller-auth|seller-signup|auth|cart|withdrawal|payment|orders|wishlist|read|affiliate)(\/|$)/.test(url.pathname);

  const newHeaders = new Headers(res.headers);
  if (isPrivate) {
    newHeaders.set("Cache-Control", "private, no-cache, no-store, must-revalidate");
    if (!newHeaders.has("X-Robots-Tag")) {
      newHeaders.set("X-Robots-Tag", "noindex, nofollow");
    }
  } else if (isSearch) {
    newHeaders.set("Cache-Control", "public, max-age=300, s-maxage=300");
    if (!newHeaders.has("X-Robots-Tag")) {
      newHeaders.set("X-Robots-Tag", "noindex, follow");
    }
  } else {
    if (!newHeaders.has("Cache-Control")) {
      // Cache public HTML for 1 hour locally, 24 hours at Cloudflare Edge CDN
      newHeaders.set("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800");
    }
    const contentType = newHeaders.get("content-type") ?? "";
    if (contentType.includes("text/html") && !newHeaders.has("Link")) {
      const cleanPath = url.pathname === "/" ? "/" : url.pathname.replace(/\/+$/, "");
      newHeaders.set("Link", `<https://salemylink.com${cleanPath}>; rel="canonical"`);
    }
  }

  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers: newHeaders,
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);

      // Server API route for Gemini SEO generation from Google Drive link
      if (url.pathname === "/api/gemini-seo") {
        const apiRes = await handleGeminiSeoRequest(request, env);
        return applySecurityHeaders(apiRes);
      }

      // 301 redirect trailing slashes (except root "/" and /api/*) to canonical non-trailing URL
      if (
        (request.method === "GET" || request.method === "HEAD") &&
        url.pathname.length > 1 &&
        url.pathname.endsWith("/") &&
        !url.pathname.startsWith("/api/")
      ) {
        const canonicalUrl = new URL(request.url);
        canonicalUrl.pathname = url.pathname.replace(/\/+$/, "");
        return applySecurityHeaders(
          new Response(null, {
            status: 301,
            headers: {
              Location: canonicalUrl.toString(),
              "Cache-Control": "public, max-age=86400",
            },
          }),
        );
      }

      // Explicit handler for sitemap-index.xml to prevent 500/404 SSR errors
      if (url.pathname === "/sitemap-index.xml") {
        return applySecurityHeaders(
          new Response(buildSitemapIndexXml(), {
            status: 200,
            headers: {
              "content-type": "application/xml; charset=utf-8",
              "cache-control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
            },
          }),
        );
      }

      // Dynamic sitemap.xml with live active products/categories/sellers/tags; falls back to static asset if upstream fails
      if (url.pathname === "/sitemap.xml" && (request.method === "GET" || request.method === "HEAD")) {
        const dynamicXml = await buildDynamicSitemapXml(env as Record<string, string | undefined>).catch(() => null);
        if (dynamicXml) {
          return applySecurityHeaders(
            new Response(request.method === "HEAD" ? null : dynamicXml, {
              status: 200,
              headers: {
                "content-type": "application/xml; charset=utf-8",
                "cache-control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
              },
            }),
          );
        }
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      const withCache = applyCacheHeaders(request, normalized);
      return applySecurityHeaders(withCache);
    } catch (error) {
      console.error(error);
      return applySecurityHeaders(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
      );
    }
  },
};
