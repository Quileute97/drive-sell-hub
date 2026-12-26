import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export const HOME_FAQ_ITEMS = [
  {
    question: "Salemylink.com là gì?",
    answer:
      "Salemylink.com là nền tảng mua bán sản phẩm digital hàng đầu Việt Nam, kết nối người mua và người bán ebook, tài liệu, khóa học online thông qua Google Drive một cách an toàn và hiệu quả.",
  },
  {
    question: "Làm thế nào để bán sản phẩm trên Salemylink?",
    answer:
      "Bạn chỉ cần đăng ký tài khoản người bán, upload sản phẩm lên Google Drive, đặt giá và mô tả. Salemylink sẽ xử lý thanh toán và giao hàng tự động cho bạn.",
  },
  {
    question: "Hoa hồng của Salemylink là bao nhiêu?",
    answer:
      "Salemylink chỉ thu hoa hồng từ 5% trên mỗi giao dịch thành công - một trong những mức thấp nhất trên thị trường.",
  },
  {
    question: "Thanh toán trên Salemylink có an toàn không?",
    answer:
      "Có, Salemylink sử dụng cổng thanh toán PayOS uy tín, hỗ trợ nhiều phương thức thanh toán như thẻ ngân hàng, chuyển khoản, ví điện tử. Mọi giao dịch đều được mã hóa và bảo mật.",
  },
] as const;

export const HomeFAQ = () => {
  const { t } = useLanguage();
  const localizedItems = [
    { question: t("faq.q1"), answer: t("faq.a1") },
    { question: t("faq.q2"), answer: t("faq.a2") },
    { question: t("faq.q3"), answer: t("faq.a3") },
    { question: t("faq.q4"), answer: t("faq.a4") },
  ];

  return (
    <section
      className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8"
      aria-labelledby="home-faq-heading"
    >
      <div className="mb-6 flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-xl bg-secondary text-primary">
          <HelpCircle className="h-5 w-5" />
        </span>
        <div>
          <h2
            id="home-faq-heading"
            className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
          >
            {t("home.faqTitle")}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t("home.faqSubtitle")}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-surface px-5 py-2 sm:px-6">
        <Accordion type="single" collapsible className="w-full">
          {localizedItems.map((item, idx) => (
            <AccordionItem
              key={item.question}
              value={`faq-${idx}`}
              className="last:border-b-0"
            >
              <AccordionTrigger className="text-left text-sm font-semibold text-foreground hover:no-underline sm:text-base">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
