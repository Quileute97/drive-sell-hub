import { Header } from "@/components/Header";
import { Hero, type PlatformStats } from "@/components/Hero";
import { ProductList } from "@/components/ProductList";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Features } from "@/components/Features";
import { Categories } from "@/components/Categories";
import { PopularTags } from "@/components/PopularTags";
import { TrustSignals, type Testimonial, type TrustStats } from "@/components/TrustSignals";
import { HomeFAQ } from "@/components/HomeFAQ";
import type { ProductCardData } from "@/components/ProductCard";
import type { SellerCardData } from "@/components/SellerCard";
import { useLanguage } from "@/contexts/LanguageContext";

interface IndexProps {
  initialProducts?: ProductCardData[] | undefined;
  initialHotProducts?: ProductCardData[] | undefined;
  initialTopSellers?: SellerCardData[] | undefined;
  initialCategories?: any[] | undefined;
  initialStats?: PlatformStats | undefined;
  initialTags?: { tag: string; count: number }[] | undefined;
  initialTrustStats?: TrustStats | undefined;
  initialTestimonials?: Testimonial[] | undefined;
}

const Index = ({
  initialProducts,
  initialHotProducts,
  initialTopSellers,
  initialCategories,
  initialStats,
  initialTags,
  initialTrustStats,
  initialTestimonials,
}: IndexProps) => {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={t("seo.homeTitle")}
        description={t("seo.homeDesc")}
        keywords={t("seo.siteKeywords")}
        url="https://salemylink.com/"
      />
      <Header />
      <main>
        <Hero initialStats={initialStats} />
        <ProductList
          initialProducts={initialProducts}
          initialHotProducts={initialHotProducts}
          initialTopSellers={initialTopSellers}
        />
        <Categories initialCategories={initialCategories} />
        <PopularTags initialTags={initialTags} />
        <Features />
        <TrustSignals
          initialStats={initialTrustStats}
          initialTestimonials={initialTestimonials}
        />
        <HomeFAQ />
      </main>
      <Footer initialCategories={initialCategories} />
    </div>
  );
};

export default Index;
