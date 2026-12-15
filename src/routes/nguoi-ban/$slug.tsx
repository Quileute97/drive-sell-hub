import { createFileRoute, isRedirect, redirect } from "@tanstack/react-router";
import SellerProfile from "@/pages/SellerProfile";
import { buildHead, SITE_URL } from "@/lib/seoHead";
import { fetchSellerBySlugOrId, getSellerSlug } from "@/lib/sellerUtils";
import { supabase } from "@/integrations/supabase/client";
import { fixVietnameseEncoding } from "@/lib/vietnameseText";
import { buildProductListItem } from "@/lib/productSchemaBuilder";

export const Route = createFileRoute("/nguoi-ban/$slug")({
  loader: async ({ params }) => {
    try {
      const seller = await fetchSellerBySlugOrId(params.slug);
      if (!seller) return { seller: null, products: [] };

      const canonicalSlug = getSellerSlug({
        full_name: seller.full_name ? fixVietnameseEncoding(seller.full_name) : null,
        user_id: seller.user_id,
      });
      if (canonicalSlug && canonicalSlug !== params.slug) {
        throw redirect({
          to: "/nguoi-ban/$slug",
          params: { slug: canonicalSlug },
          statusCode: 301,
        });
      }

      const { data: products } = await supabase
        .from("products")
        .select(`
          id, title, slug, description, short_description, thumbnail_url, images,
          google_drive_link, download_only_link, read_only, price, original_price,
          rating_average, rating_count, download_count, view_count,
          file_format, file_size, tags, seller_id, created_at, updated_at,
          profiles!products_seller_id_fkey(user_id, full_name, avatar_url, is_verified),
          categories(id, name, slug)
        `)
        .eq("seller_id", seller.user_id)
        .eq("status", "active")
        .order("download_count", { ascending: false })
        .limit(48);

      return {
        seller,
        products: products || [],
      };
    } catch (err) {
      if (isRedirect(err)) throw err;
      return { seller: null, products: [] };
    }
  },
  head: ({ params, loaderData }) => {
    const seller = loaderData?.seller;
    if (!seller) {
      return buildHead({
        title: "Không tìm thấy người bán",
        description: "Gian hàng này không tồn tại hoặc không còn hoạt động trên Salemylink.",
        path: `/nguoi-ban/${params.slug}`,
        noindex: true,
      });
    }

    const sellerName = seller.full_name ? fixVietnameseEncoding(seller.full_name) : "Người bán uy tín";
    const canonicalSlug = getSellerSlug({ full_name: sellerName, user_id: seller.user_id });
    const path = `/nguoi-ban/${canonicalSlug}`;
    const products = loaderData?.products || [];

    const breadcrumb = {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}${path}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Người bán", item: `${SITE_URL}/nguoi-ban` },
        { "@type": "ListItem", position: 3, name: sellerName, item: `${SITE_URL}${path}` },
      ],
    };

    const profilePage = {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}${path}#profile`,
      name: `${sellerName} – Gian hàng người bán trên Salemylink`,
      description: `Khám phá các sản phẩm digital chất lượng cao từ ${sellerName}. Mua tài liệu, ebook, khóa học uy tín giao nhanh qua Google Drive.`,
      url: `${SITE_URL}${path}`,
      inLanguage: "vi-VN",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
      },
      mainEntity: {
        "@type": "Person",
        "@id": `${SITE_URL}${path}#seller`,
        name: sellerName,
        url: `${SITE_URL}${path}`,
        ...(seller?.avatar_url ? { image: seller.avatar_url } : {}),
        worksFor: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "Salemylink.com",
          url: SITE_URL,
        },
      },
    };

    const structuredData: object[] = [breadcrumb, profilePage];

    if (products.length > 0) {
      structuredData.push({
        "@type": "ItemList",
        "@id": `${SITE_URL}${path}#products`,
        name: `Top sản phẩm nổi bật của ${sellerName}`,
        numberOfItems: products.length,
        itemListElement: products.map((p, i) =>
          buildProductListItem({
            position: i + 1,
            name: p.title,
            slug: p.slug,
            description: (p as any).description || (p as any).short_description,
            thumbnail_url: p.thumbnail_url,
            images: (p as any).images,
            google_drive_link: (p as any).google_drive_link,
            price: p.price,
          })
        ),
      });
    }

    return buildHead({
      title: `${sellerName} – Gian hàng người bán`,
      description: `Khám phá các sản phẩm digital, ebook, tài liệu học tập từ ${sellerName} trên Salemylink. Tải ngay sau khi thanh toán.`,
      path,
      image: seller?.avatar_url || undefined,
      keywords: `${sellerName}, gian hàng người bán, tài liệu số, ebook, salemylink`,
      structuredData,
    });
  },
  component: SellerRoutePage,
});

function SellerRoutePage() {
  const loaderData = Route.useLoaderData();
  return <SellerProfile initialSeller={loaderData?.seller} initialProducts={loaderData?.products} />;
}
