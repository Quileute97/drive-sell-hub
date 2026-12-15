// ported from main.tsx
import "@fontsource/inter";

import { useEffect } from "react";
import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
  useRouter,
} from "@tanstack/react-router";


import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AffiliateTracker } from "@/components/AffiliateTracker";
import { TelegramCommunityWidget } from "@/components/TelegramCommunityWidget";
import { BackToTop } from "@/components/BackToTop";
import { QuickViewModal } from "@/components/QuickViewModal";
import { QuickViewProvider } from "@/contexts/QuickViewContext";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import NotFound from "@/pages/NotFound";
import appCss from "../styles.css?url";

// Structured data preserved from index.html (single @graph script tag) with multilingual support
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://salemylink.com/#website",
      url: "https://salemylink.com",
      name: "Salemylink.com",
      alternateName: ["Salemylink", "Sale My Link"],
      description: "Nền tảng bán sản phẩm digital hàng đầu Việt Nam - Digital Products Marketplace",
      inLanguage: "vi-VN",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://salemylink.com/search?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://salemylink.com/#organization",
      name: "Salemylink.com",
      url: "https://salemylink.com",
      logo: {
        "@type": "ImageObject",
        url: "https://salemylink.com/logo.png",
        width: 512,
        height: 512,
      },
      image: "https://salemylink.com/og-image.png",
      description: "Nền tảng thương mại điện tử hàng đầu cho sản phẩm digital tại Việt Nam.",
      foundingDate: "2024",
      areaServed: [{ "@type": "Country", name: "Vietnam" }, { "@type": "AdministrativeArea", name: "Worldwide" }],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "support@salemylink.com",
        availableLanguage: ["Vietnamese"],
      },
      sameAs: ["https://t.me/+2ZkLgrmVJgBkMGM1"],
    },
    {
      "@type": "OnlineStore",
      "@id": "https://salemylink.com/#store",
      name: "Salemylink.com",
      url: "https://salemylink.com",
      description: "Marketplace sản phẩm digital - Mua bán ebook, tài liệu, khóa học online",
      parentOrganization: { "@id": "https://salemylink.com/#organization" },
      currenciesAccepted: "VND, USD",
      paymentAccepted: "Credit Card, Bank Transfer, PayOS",
      priceRange: "₫₫ / $$",
      areaServed: "Worldwide",
    },
  ],
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "UTF-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: "Salemylink - Mua Bán Tài Liệu Số, Ebook & Khóa Học" },
      {
        name: "description",
        content:
          "Marketplace mua bán tài liệu số, ebook, khóa học online qua Google Drive uy tín tại Việt Nam. Tải xuống tức thì, thanh toán PayOS an toàn.",
      },
      { name: "author", content: "Salemylink.com" },
      {
        name: "keywords",
        content:
          "bán sản phẩm digital, ebook việt nam, tài liệu digital, khóa học online, google drive, thương mại điện tử, marketplace digital, bán tài liệu online, tài liệu y khoa, đề thi",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://salemylink.com/" },
      { property: "og:image", content: "https://salemylink.com/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Salemylink - Marketplace Ebook, Tài Liệu Học Tập & Khóa Học Online",
      },
      { property: "og:locale", content: "vi_VN" },
      { property: "og:site_name", content: "Salemylink.com" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:url", content: "https://salemylink.com/" },
      { name: "twitter:image", content: "https://salemylink.com/og-image.png" },
      {
        name: "twitter:image:alt",
        content: "Salemylink - Marketplace Ebook, Tài Liệu Học Tập & Khóa Học Online",
      },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      {
        name: "googlebot",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      {
        name: "bingbot",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      {
        name: "baiduspider",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      {
        name: "yandexbot",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "theme-color", content: "#06317a" },
      { name: "google-adsense-account", content: "ca-pub-7347008033628572" },
      { name: "format-detection", content: "telephone=no" },
      { name: "geo.region", content: "VN" },
      { name: "geo.placename", content: "Vietnam" },
      { name: "language", content: "Vietnamese" },
      { httpEquiv: "content-language", content: "vi" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://dfalphamyvdfewixrnju.supabase.co" },
      { rel: "preconnect", href: "https://lh3.googleusercontent.com", crossOrigin: "anonymous" },
      { rel: "preconnect", href: "https://drive.google.com" },
      { rel: "dns-prefetch", href: "https://drive.google.com" },
      { rel: "dns-prefetch", href: "https://lh3.googleusercontent.com" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
      { rel: "icon", href: "/favicon.ico" },
    ],
    scripts: [
      // Google tag (gtag.js)
      { src: "https://www.googletagmanager.com/gtag/js?id=G-W8381N2VE8", async: true },
      {
        children:
          "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W8381N2VE8');",
      },
      // Google AdSense
      {
        src: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7347008033628572",
        async: true,
        crossOrigin: "anonymous",
      },
      // Structured data - combined @graph
      { type: "application/ld+json", id: "root-structured-data", children: JSON.stringify(structuredData) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: () => <NotFound />,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <meta
          name="impact-site-verification"
          {...({ value: "177219d4-61ba-4428-baa0-ec5b39e6fa62" } as Record<string, string>)}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // Web Vitals monitoring after app mounts
  useEffect(() => {
    import("@/lib/webVitals").then(({ initWebVitals }) => {
      initWebVitals();
    });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <AuthProvider>
          <TooltipProvider>
            <QuickViewProvider>
              <Toaster />
              <Sonner />
              <AffiliateTracker />
              <TelegramCommunityWidget />
              <BackToTop />
              <QuickViewModal />
              <Outlet />
            </QuickViewProvider>
          </TooltipProvider>
        </AuthProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="max-w-md w-full text-center space-y-4">
        <h1 className="text-xl font-semibold text-foreground">This page didn't load</h1>
        <p className="text-muted-foreground">
          Đã xảy ra lỗi. Bạn có thể thử lại hoặc quay về trang chủ.
        </p>
        <div className="flex justify-center gap-2">
          <button
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Try again
          </button>
          <a
            className="px-4 py-2 rounded-md border border-border bg-background text-foreground"
            href="/"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}
