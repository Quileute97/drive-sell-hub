import { createFileRoute } from "@tanstack/react-router";
import TradingToolsBridge from "@/pages/TradingToolsBridge";
import { buildHead, SITE_URL } from "@/lib/seoHead";

export const Route = createFileRoute("/go/trading-tools")({
  head: () =>
    buildHead({
      title: "Bộ Công Cụ Giao Dịch cTrader & Checklist Quản Lý Vốn Pro | Salemylink",
      description: "Nhận trọn bộ công cụ cTrader tối ưu, checklist quản lý vốn chuẩn Pro và tài liệu thực chiến độc quyền từ Salemylink. Đối tác chính thức FxPro.",
      path: "/go/trading-tools",
      image: `${SITE_URL}/images/trading-tools-mockup.jpg`,
      type: "website",
      structuredData: [
        {
          "@type": "BreadcrumbList",
          "@id": `${SITE_URL}/go/trading-tools#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
            {
              "@type": "ListItem",
              position: 2,
              name: "Bộ Công Cụ Giao Dịch cTrader",
              item: `${SITE_URL}/go/trading-tools`,
            },
          ],
        },
        {
          "@type": "WebPage",
          "@id": `${SITE_URL}/go/trading-tools#webpage`,
          url: `${SITE_URL}/go/trading-tools`,
          name: "Bộ Công Cụ Giao Dịch cTrader & Checklist Quản Lý Vốn Pro",
          description: "Nhận trọn bộ công cụ cTrader tối ưu, checklist quản lý vốn chuẩn Pro và tài liệu thực chiến độc quyền từ Salemylink.",
          inLanguage: "vi-VN",
          isPartOf: { "@id": `${SITE_URL}/#website` },
        },
      ],
    }),
  component: TradingToolsBridge,
});
