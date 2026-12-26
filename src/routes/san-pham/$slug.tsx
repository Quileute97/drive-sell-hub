import { createFileRoute, isRedirect, redirect } from "@tanstack/react-router";
import ProductDetail from "@/pages/ProductDetail";
import { supabase } from "@/integrations/supabase/client";
import { buildHead, cleanSeoText, SITE_URL } from "@/lib/seoHead";
import { fixVietnameseEncoding } from "@/lib/vietnameseText";
import { getProductReviewData } from "@/lib/reviews";
import { buildProductSchema, cleanSchemaName } from "@/lib/productSchemaBuilder";
import { resolveAllProductImages, sanitizeImageUrl, sanitizeImageArray } from "@/lib/productImages";
import { safeIsoDate } from "@/lib/skuUtils";
import { getSellerSlug } from "@/lib/sellerUtils";

export const Route = createFileRoute("/san-pham/$slug")({
  loader: async ({ params }) => {
    try {
      const slug = decodeURIComponent(params.slug || "").trim().replace(/\/$/, "");
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(slug);

      const query = supabase
        .from("products")
        .select(
          "id, slug, title, short_description, description, price, original_price, thumbnail_url, images, google_drive_link, download_only_link, read_only, meta_title, meta_description, rating_average, rating_count, download_count, view_count, file_size, file_format, tags, seller_id, category_id, created_at, updated_at, status, profiles!products_seller_id_fkey(user_id, full_name, avatar_url, is_verified), categories(id, name, slug)"
        );

      const { data } = isUuid
        ? await query.or(`id.eq.${slug},slug.eq."${slug}"`).maybeSingle()
        : await query.eq("slug", slug).maybeSingle();

      if (!data) return null;

      // 301 redirect UUID or non-canonical slug to canonical product URL
      if (data.slug && data.slug !== slug && data.status === "active") {
        throw redirect({
          to: "/san-pham/$slug",
          params: { slug: data.slug },
          statusCode: 301,
        });
      }

      const seller = (data as any).profiles;
      const category = (data as any).categories;

      // Fetch approved reviews & related products in parallel for SSR SEO & internal linking
      const [{ ratingValue, reviewCount, reviews }, relatedRes] = await Promise.all([
        getProductReviewData(
          data.id,
          Number(data.rating_average) || 0,
          Number(data.rating_count) || 0,
          5
        ),
        data.category_id
          ? supabase
              .from("products")
              .select(
                "id, slug, title, short_description, price, original_price, thumbnail_url, images, google_drive_link, download_only_link, read_only, download_count, view_count, rating_average, rating_count, file_format, file_size, tags, seller_id, profiles!products_seller_id_fkey(user_id, full_name, avatar_url, is_verified), categories(id, name, slug)"
              )
              .eq("status", "active")
              .eq("category_id", data.category_id)
              .neq("id", data.id)
              .order("download_count", { ascending: false })
              .limit(6)
          : Promise.resolve({ data: [] as any[] }),
      ]);

      const relatedProducts = ((relatedRes as any)?.data || []).map((p: any) => ({
        ...p,
        thumbnail_url: sanitizeImageUrl(p.thumbnail_url),
        images: sanitizeImageArray(p.images),
      }));

      const plainDescription = (data.description || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
      const cleanThumbnail = sanitizeImageUrl(data.thumbnail_url);
      const cleanImages = sanitizeImageArray(data.images);

      return {
        ...data,
        id: data.id,
        slug: data.slug,
        title: fixVietnameseEncoding(data.title),
        name: fixVietnameseEncoding(data.title),
        metaTitle: data.meta_title ? fixVietnameseEncoding(data.meta_title) : null,
        metaDescription: data.meta_description ? fixVietnameseEncoding(data.meta_description) : null,
        shortDescription: data.short_description ? fixVietnameseEncoding(data.short_description) : null,
        plainDescription,
        price: Number(data.price) || 0,
        original_price: data.original_price ? Number(data.original_price) : null,
        thumbnail_url: cleanThumbnail,
        images: cleanImages,
        google_drive_link: data.google_drive_link || null,
        download_count: Number(data.download_count) || 0,
        ratingAverage: Number(data.rating_average) || 0,
        ratingCount: reviewCount,
        ratingValue,
        reviews,
        sellerName: seller?.full_name || null,
        sellerSlug: getSellerSlug({
          full_name: seller?.full_name || null,
          user_id: seller?.user_id || data.seller_id || undefined,
        }),
        sellerAvatar: seller?.avatar_url || null,
        categoryName: category?.name || null,
        categorySlug: category?.slug || null,
        fileFormat: data.file_format || null,
        fileSize: data.file_size || null,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
        relatedProducts,
      };
    } catch (err) {
      if (isRedirect(err)) throw err;
      return null;
    }
  },
  head: ({ params, loaderData }) => {
    const rawSlug = decodeURIComponent(params.slug || "").trim().replace(/\/$/, "");
    const canonicalSlug = (loaderData?.slug || rawSlug).trim();
    const path = `/san-pham/${canonicalSlug}`;
    if (!loaderData || loaderData.status !== "active") {
      return buildHead({
        title: "Sản phẩm không có sẵn",
        description: "Tài liệu này hiện không tồn tại hoặc đã bị gỡ khỏi hệ thống Salemylink.",
        path,
        noindex: true,
      });
    }

    const formattedPrice =
      Number(loaderData.price) === 0
        ? "Miễn phí"
        : new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(loaderData.price);

    // Unique Title for every product (SERP-friendly length, stripped of stray leading quotes & unclosed parentheses)
    const cleanNameForMeta = cleanSeoText(loaderData.name);
    const customTitle = loaderData.metaTitle ? cleanSeoText(loaderData.metaTitle) : null;
    const rawFullTitle = customTitle && customTitle.length >= 15
      ? (customTitle.includes("Salemylink") ? customTitle : `${customTitle} | Salemylink`)
      : `${cleanNameForMeta} - ${formattedPrice} | Salemylink`;

    const clampTitleForSerp = (raw: string): string => {
      const cleaned = cleanSeoText(raw);
      if (cleaned.length <= 68) return cleaned;
      const suffix = " | Salemylink";
      const base = cleaned.endsWith(suffix) ? cleaned.slice(0, -suffix.length) : cleaned;
      const maxBase = 68 - suffix.length;
      if (base.length <= maxBase) return `${base}${suffix}`;
      const cut = base.slice(0, maxBase - 1);
      const lastSpace = cut.lastIndexOf(" ");
      let trimmed = lastSpace > Math.floor(maxBase * 0.6) ? cut.slice(0, lastSpace) : cut;
      // Strip any unclosed parenthetical fragment like "(FDE" or trailing punctuation/quotes
      trimmed = trimmed.replace(/\s*\([^)]*$/, "").replace(/[\s\-–—,:;(["'“”]+$/, "").trim();
      return `${trimmed}…${suffix}`;
    };
    const title = clampTitleForSerp(rawFullTitle);

    // Unique Meta Description for every product (clean leading ellipsis/quotes, complete sentence preferred)
    const categoryInfo = loaderData.categoryName ? ` (${loaderData.categoryName})` : "";
    const formatInfo = loaderData.fileFormat ? ` định dạng ${loaderData.fileFormat}` : "";
    const rawCustomDesc = loaderData.metaDescription || loaderData.shortDescription;
    const customDesc = rawCustomDesc ? cleanSeoText(rawCustomDesc) : "";
    const desc =
      customDesc && customDesc.length >= 20
        ? customDesc
        : `${cleanNameForMeta}${categoryInfo}${formatInfo}. Giao dịch an toàn, tải xuống ngay sau khi thanh toán qua Google Drive trên Salemylink.`;

    const defaultValidFrom = safeIsoDate(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const validFrom = safeIsoDate(loaderData.createdAt, defaultValidFrom);
    const modifiedIso = safeIsoDate(loaderData.updatedAt || loaderData.createdAt, validFrom);

    const productImages = resolveAllProductImages({
      thumbnail_url: loaderData.thumbnail_url,
      images: loaderData.images,
      google_drive_link: loaderData.google_drive_link,
    });
    const finalImage = productImages[0] || `${SITE_URL}/og-image.png`;

    const breadcrumbNode = {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}${path}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
        ...(loaderData.categorySlug
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: loaderData.categoryName,
                item: `${SITE_URL}/danh-muc/${loaderData.categorySlug}`,
              },
            ]
          : []),
        {
          "@type": "ListItem",
          position: loaderData.categorySlug ? 3 : 2,
          name: cleanSchemaName(loaderData.name),
          item: `${SITE_URL}${path}`,
        },
      ],
    };

    const productSchema = buildProductSchema({
      id: loaderData.id,
      slug: canonicalSlug,
      name: loaderData.name,
      description: desc,
      price: loaderData.price,
      categoryName: loaderData.categoryName,
      categorySlug: loaderData.categorySlug,
      sellerName: loaderData.sellerName,
      sellerSlug: loaderData.sellerSlug,
      thumbnail_url: loaderData.thumbnail_url,
      images: loaderData.images,
      google_drive_link: loaderData.google_drive_link,
      ratingValue: loaderData.ratingValue,
      ratingAverage: loaderData.ratingAverage,
      ratingCount: loaderData.ratingCount,
      reviews: loaderData.reviews,
      fileFormat: loaderData.fileFormat,
      fileSize: loaderData.fileSize,
      tags: Array.isArray(loaderData.tags) ? loaderData.tags : null,
      createdAt: loaderData.createdAt,
      updatedAt: loaderData.updatedAt,
    });

    const itemPageNode = {
      "@type": "ItemPage",
      "@id": `${SITE_URL}${path}#webpage`,
      url: `${SITE_URL}${path}`,
      name: title,
      description: desc,
      datePublished: validFrom,
      dateModified: modifiedIso,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${SITE_URL}${path}#breadcrumb` },
      mainEntity: { "@id": `${SITE_URL}${path}#product` },
      inLanguage: "vi-VN",
    };

    const faqItems: { name: string; text: string }[] = [
      {
        name: `${loaderData.name} có định dạng file gì?`,
        text: loaderData.fileFormat
          ? `Sản phẩm được cung cấp ở định dạng ${loaderData.fileFormat}${loaderData.fileSize ? `, dung lượng ${loaderData.fileSize}` : ""}. Bạn có thể tải xuống và sử dụng ngay sau khi thanh toán thành công.`
          : `Sản phẩm được cung cấp ở định dạng digital, bạn có thể tải xuống ngay sau khi thanh toán thành công.`,
      },
      {
        name: `Giá ${loaderData.name} là bao nhiêu?`,
        text: `${loaderData.name} hiện có giá ${new Intl.NumberFormat("vi-VN").format(loaderData.price)} VND${
          loaderData.original_price && loaderData.original_price > loaderData.price
            ? ` (giảm ${Math.round(((loaderData.original_price - loaderData.price) / loaderData.original_price) * 100)}% từ ${new Intl.NumberFormat("vi-VN").format(loaderData.original_price)} VND)`
            : ""
        }. Thanh toán an toàn, tức thì qua PayOS, VietQR, thẻ ngân hàng trên Salemylink.com.`,
      },
      {
        name: `Mua ${loaderData.name} ở đâu uy tín?`,
        text: `Bạn có thể mua ${loaderData.name} tại Salemylink.com - nền tảng thương mại điện tử sản phẩm digital uy tín tại Việt Nam. Sản phẩm được bán bởi ${loaderData.sellerName || "người bán uy tín"}${loaderData.download_count > 0 ? `, đã có ${loaderData.download_count} lượt tải` : ""}${loaderData.ratingCount > 0 ? ` và ${loaderData.ratingCount} đánh giá` : ""}.`,
      },
      {
        name: "Tôi nhận sản phẩm như thế nào sau khi mua?",
        text: "Sau khi thanh toán thành công, bạn sẽ nhận được link Google Drive tải sản phẩm ngay lập tức trên trang xác nhận đơn hàng và qua email. Sản phẩm số giao tức thì 24/7.",
      },
      {
        name: "Có hỗ trợ sau khi mua không?",
        text: `Có, người bán ${loaderData.sellerName || "trên Salemylink"} cung cấp hỗ trợ cho sản phẩm. Bạn có thể liên hệ trực tiếp qua trang hồ sơ người bán hoặc email hỗ trợ support@salemylink.com.`,
      },
    ];

    if (loaderData.ratingCount > 0) {
      faqItems.push({
        name: `${loaderData.name} có tốt không? Đánh giá thế nào?`,
        text: `${loaderData.name} được đánh giá ${Number(loaderData.ratingValue || loaderData.ratingAverage || 5).toFixed(1)}/5 sao bởi ${loaderData.ratingCount} khách hàng trên Salemylink.com.`,
      });
    }

    const faqNode = {
      "@type": "FAQPage",
      "@id": `${SITE_URL}${path}#faq`,
      mainEntity: faqItems.map((faq) => ({
        "@type": "Question",
        name: faq.name,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.text,
        },
      })),
    };

    const graphNodes = [
      breadcrumbNode,
      productSchema,
      itemPageNode,
      faqNode,
    ];

    return buildHead({
      title,
      ogTitle: rawFullTitle,
      twTitle: rawFullTitle,
      description: desc,
      path,
      type: "product",
      image: finalImage,
      price: loaderData.price,
      currency: "VND",
      publishedTime: validFrom,
      modifiedTime: modifiedIso,
      author: loaderData.sellerName || undefined,
      keywords: Array.isArray(loaderData.tags) && loaderData.tags.length > 0 ? loaderData.tags : undefined,
      structuredData: {
        "@context": "https://schema.org",
        "@graph": graphNodes,
      },
    });
  },
  component: ProductRoutePage,
});

function ProductRoutePage() {
  const loaderData = Route.useLoaderData();
  return (
    <ProductDetail
      initialProduct={loaderData}
      initialRelatedProducts={(loaderData as any)?.relatedProducts}
    />
  );
}
