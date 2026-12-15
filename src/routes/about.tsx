import { createFileRoute } from "@tanstack/react-router";
import About from "@/pages/About";
import { buildHead, SITE_URL } from "@/lib/seoHead";

export const Route = createFileRoute("/about")({
  head: () =>
    buildHead({
      title: "Về Salemylink – Marketplace tài liệu số Việt Nam",
      description: "Tìm hiểu về Salemylink: nền tảng mua bán ebook, tài liệu, khóa học qua Google Drive an toàn cho người Việt.",
      path: "/about",
      structuredData: [
        {
          "@type": "BreadcrumbList",
          "@id": `${SITE_URL}/about#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Về Salemylink", item: `${SITE_URL}/about` },
          ],
        },
        {
          "@type": "AboutPage",
          "@id": `${SITE_URL}/about#webpage`,
          url: `${SITE_URL}/about`,
          name: "Về Salemylink – Marketplace tài liệu số Việt Nam",
          description: "Tìm hiểu về Salemylink: nền tảng mua bán ebook, tài liệu, khóa học qua Google Drive an toàn cho người Việt.",
          inLanguage: "vi-VN",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: { "@id": `${SITE_URL}/#organization` },
        },
      ],
    }),
  component: About,
});
