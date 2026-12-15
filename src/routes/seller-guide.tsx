import { createFileRoute } from "@tanstack/react-router";
import SellerGuide from "@/pages/SellerGuide";
import { buildHead, SITE_URL } from "@/lib/seoHead";

export const Route = createFileRoute("/seller-guide")({
  head: () =>
    buildHead({
      title: "Hướng dẫn bán hàng trên Salemylink",
      description: "Hướng dẫn chi tiết cách đăng sản phẩm, đặt giá, tối ưu SEO và rút tiền khi bán tài liệu số trên Salemylink.",
      path: "/seller-guide",
      structuredData: [
        {
          "@type": "BreadcrumbList",
          "@id": `${SITE_URL}/seller-guide#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Hướng dẫn bán hàng", item: `${SITE_URL}/seller-guide` },
          ],
        },
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/seller-guide#webpage`,
          url: `${SITE_URL}/seller-guide`,
          name: "Hướng dẫn bán hàng trên Salemylink",
          description: "Hướng dẫn chi tiết cách đăng sản phẩm, đặt giá, tối ưu SEO và rút tiền khi bán tài liệu số trên Salemylink.",
          inLanguage: "vi-VN",
          isPartOf: { "@id": `${SITE_URL}/#website` },
        },
      ],
    }),
  component: SellerGuide,
});
