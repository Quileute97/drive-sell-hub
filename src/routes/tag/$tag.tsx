import { createFileRoute, redirect } from "@tanstack/react-router";
import TagProducts from "@/pages/TagProducts";
import { getTagSeo, hasTagOverride } from "@/data/seoOverrides";
import { buildHead, SITE_URL } from "@/lib/seoHead";
import { supabase } from "@/integrations/supabase/client";
import { fixVietnameseEncoding } from "@/lib/vietnameseText";
import { buildProductListItem } from "@/lib/productSchemaBuilder";

function buildTagVariants(raw: string): string[] {
  const trimmed = raw.trim();
  if (!trimmed) return [];
  const lower = trimmed.toLowerCase();
  const upper = trimmed.toUpperCase();
  const capitalized = lower.charAt(0).toUpperCase() + lower.slice(1);
  const titleCase = lower.replace(/\b\p{L}/gu, (c) => c.toUpperCase());
  return Array.from(new Set([trimmed, lower, upper, capitalized, titleCase]));
}

export const Route = createFileRoute("/tag/$tag")({
  beforeLoad: ({ params }) => {
    const decoded = decodeURIComponent(params.tag || "").trim();
    const canonicalTag = decoded.toLowerCase();
    if (decoded && decoded !== canonicalTag) {
      throw redirect({
        to: "/tag/$tag",
        params: { tag: canonicalTag },
        statusCode: 301,
      });
    }
  },
  loader: async ({ params }) => {
    try {
      const decoded = decodeURIComponent(params.tag || "").trim();
      const variants = buildTagVariants(decoded);
      if (variants.length === 0) return { items: [] };
      const { data } = await supabase
        .from("products")
        .select(`*, profiles!products_seller_id_fkey(user_id, full_name, avatar_url, is_verified), categories(id, name, slug)`)
        .eq("status", "active")
        .overlaps("tags", variants)
        .order("download_count", { ascending: false })
        .limit(24);
      return { items: data || [] };
    } catch {
      return { items: [] };
    }
  },
  head: ({ params, loaderData }) => {
    const tag = decodeURIComponent(params.tag || "").trim().toLowerCase();
    const seo = getTagSeo(tag);
    const path = `/tag/${encodeURIComponent(tag)}`;
    const items = loaderData?.items ?? [];
    const noindex = items.length === 0 && !hasTagOverride(tag);
    const breadcrumb = {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}${path}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: `Tag: ${tag}`, item: `${SITE_URL}${path}` },
      ],
    };

    const collectionPage = {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}${path}#collection`,
      name: seo.title,
      description: seo.description,
      url: `${SITE_URL}${path}`,
      inLanguage: "vi-VN",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
      },
      mainEntity: {
        "@type": "ItemList",
        name: seo.title,
        numberOfItems: items.length,
        itemListElement: items.map((p, i) =>
          buildProductListItem({
            position: i + 1,
            name: fixVietnameseEncoding(p.title),
            slug: p.slug,
            description: (p as any).description || (p as any).short_description,
            thumbnail_url: p.thumbnail_url,
            images: (p as any).images,
            google_drive_link: p.google_drive_link,
            price: p.price,
            categoryName: (p as any).categories?.name,
          })
        ),
      },
    };

    const structuredData: object[] = [breadcrumb, collectionPage];
    return buildHead({
      title: seo.title,
      description: seo.description,
      path,
      keywords: seo.keywords,
      ogTitle: seo.ogTitle,
      ogDescription: seo.ogDescription,
      twTitle: seo.twTitle,
      twDescription: seo.twDescription,
      noindex,
      structuredData: noindex ? undefined : structuredData,
    });
  },
  component: TagRoutePage,
});

function TagRoutePage() {
  const loaderData = Route.useLoaderData();
  return <TagProducts initialProducts={loaderData?.items} />;
}
