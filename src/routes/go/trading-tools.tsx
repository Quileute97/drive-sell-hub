import { createFileRoute } from "@tanstack/react-router";
import TradingToolsBridge from "@/pages/TradingToolsBridge";
import { buildHead } from "@/lib/seoHead";

export const Route = createFileRoute("/go/trading-tools")({
  head: () =>
    buildHead({
      title: "Bộ Công Cụ Giao Dịch cTrader & Checklist Quản Lý Vốn Pro | Salemylink",
      description: "Nhận trọn bộ công cụ cTrader tối ưu, checklist quản lý vốn chuẩn Pro và tài liệu thực chiến độc quyền từ Salemylink. Đối tác chính thức FxPro.",
      path: "/go/trading-tools",
      image: "https://salemylink.com/images/trading-tools-mockup.jpg",
      type: "website",
    }),
  component: TradingToolsBridge,
});
