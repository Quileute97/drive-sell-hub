import { createFileRoute } from "@tanstack/react-router";
import HowItWorks from "@/pages/HowItWorks";
import { buildHead, SITE_URL } from "@/lib/seoHead";

export const Route = createFileRoute("/how-it-works")({
  head: () =>
    buildHead({
      title: "Cách thức hoạt động của Salemylink",
      description: "Hướng dẫn mua và bán sản phẩm digital trên Salemylink: đăng sản phẩm, thanh toán PayOS, giao hàng tự động.",
      path: "/how-it-works",
      structuredData: [
        {
          "@type": "BreadcrumbList",
          "@id": `${SITE_URL}/how-it-works#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Cách hoạt động", item: `${SITE_URL}/how-it-works` },
          ],
        },
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/how-it-works#webpage`,
          url: `${SITE_URL}/how-it-works`,
          name: "Cách thức hoạt động của Salemylink",
          description: "Hướng dẫn mua và bán sản phẩm digital trên Salemylink: đăng sản phẩm, thanh toán PayOS, giao hàng tự động.",
          inLanguage: "vi-VN",
          isPartOf: { "@id": `${SITE_URL}/#website` },
        },
      ],
    }),
  component: HowItWorks,
});
