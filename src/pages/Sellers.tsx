import { useEffect, useState } from "react";
import { ShieldCheck, Star, Store, Users, Zap } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SellerCard, type SellerCardData } from "@/components/SellerCard";
import { EmptyState } from "@/components/States";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Sellers({
  initialSellers,
}: {
  initialSellers?: SellerCardData[];
}) {
  const { t } = useLanguage();
  const [sellers, setSellers] = useState<SellerCardData[]>(
    initialSellers || []
  );
  const [loading, setLoading] = useState(!initialSellers);

  useEffect(() => {
    if (initialSellers && initialSellers.length > 0) return;

    let cancelled = false;
    const fetchSellers = async () => {
      try {
        const { data: activeProducts, error } = await supabase
          .from("products")
          .select(
            "seller_id, tags, rating_average, rating_count, profiles!products_seller_id_fkey(user_id, full_name, avatar_url, created_at, is_verified)"
          )
          .eq("status", "active")
          .limit(1000);

        if (error) throw error;
        if (cancelled) return;

        const sellerMap = new Map<
          string,
          {
            user_id: string;
            full_name: string | null;
            avatar_url: string | null;
            created_at: string | null;
            is_verified: boolean | null;
            productsCount: number;
            weightedSum: number;
            reviewsCount: number;
            tagCounts: Map<string, { label: string; count: number }>;
          }
        >();

        for (const row of activeProducts || []) {
          const sid = (row as any).seller_id as string | null;
          if (!sid) continue;
          const prof = (row as any).profiles;
          const item = sellerMap.get(sid) || {
            user_id: sid,
            full_name: prof?.full_name || "Người bán",
            avatar_url: prof?.avatar_url || null,
            created_at: prof?.created_at || null,
            is_verified: prof?.is_verified ?? null,
            productsCount: 0,
            weightedSum: 0,
            reviewsCount: 0,
            tagCounts: new Map<string, { label: string; count: number }>(),
          };
          item.productsCount += 1;
          const rawTags = (row as any).tags;
          if (Array.isArray(rawTags)) {
            const seen = new Set<string>();
            for (const rawTag of rawTags) {
              if (typeof rawTag !== "string") continue;
              const cleaned = rawTag.trim();
              if (!cleaned) continue;
              const key = cleaned.toLowerCase();
              if (seen.has(key)) continue;
              seen.add(key);
              const existing = item.tagCounts.get(key);
              if (existing) existing.count += 1;
              else item.tagCounts.set(key, { label: cleaned, count: 1 });
            }
          }
          const rc = Number((row as any).rating_count) || 0;
          const ra = Number((row as any).rating_average) || 0;
          if (rc > 0 && ra > 0) {
            item.weightedSum += rc * ra;
            item.reviewsCount += rc;
          }
          sellerMap.set(sid, item);
        }

        const formatted: SellerCardData[] = Array.from(sellerMap.values())
          .sort(
            (a, b) =>
              (b.is_verified ? 50 : 0) +
              b.reviewsCount * 20 +
              b.productsCount * 3 -
              ((a.is_verified ? 50 : 0) +
                a.reviewsCount * 20 +
                a.productsCount * 3)
          )
          .map((s) => ({
            user_id: s.user_id,
            full_name: s.full_name,
            avatar_url: s.avatar_url,
            created_at: s.created_at,
            is_verified: s.is_verified,
            productsCount: s.productsCount,
            avgRating: s.reviewsCount > 0 ? s.weightedSum / s.reviewsCount : 0,
            topTags: Array.from(s.tagCounts.values())
              .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "vi"))
              .slice(0, 4)
              .map((t) => t.label),
          }));

        setSellers(formatted);
      } catch (error) {
        console.error("Error fetching sellers:", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchSellers();
    return () => {
      cancelled = true;
    };
  }, [initialSellers]);

  const pageUrl = "https://salemylink.com/nguoi-ban";

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={t("seo.sellersTitle")}
        description={t("seo.sellersDesc")}
        keywords={t("seo.siteKeywords")}
        url={pageUrl}
      />
      <Header />

      <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumb items={[{ label: t("nav.sellers") }]} />

        {/* Page Header */}
        <header className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <Store className="h-3.5 w-3.5" />
                <span>{t("store.sellersPageBadge")}</span>
              </div>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {t("store.sellersPageTitle")}
              </h1>
              <p className="mt-1 max-w-2xl text-pretty text-sm text-muted-foreground sm:text-base">
                {t("store.sellersPageSubtitle")}
              </p>
            </div>
            {!loading && (
              <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-semibold text-primary tabular-nums">
                <Users className="h-4 w-4" />
                <span>{t("store.sellersCount", { count: sellers.length })}</span>
              </div>
            )}
          </div>
        </header>

        {/* Sellers Grid */}
        {loading ? (
          <div className="grid gap-3.5 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="rounded-2xl border border-border bg-surface p-4 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <Skeleton className="size-10 rounded-full" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
                <Skeleton className="h-8 w-full rounded-lg" />
              </div>
            ))}
          </div>
        ) : sellers.length === 0 ? (
          <EmptyState
            icon={Users}
            title={t("store.noSellersTitle")}
            description={t("store.noSellersDesc")}
          />
        ) : (
          <section
            aria-label={t("nav.sellers")}
            className="grid gap-3.5 sm:gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {sellers.map((seller) => (
              <SellerCard key={seller.user_id} seller={seller} />
            ))}
          </section>
        )}

        {/* Trust Highlights */}
        <section
          aria-label={t("store.whyBuyFromSellers")}
          className="rounded-2xl border border-border bg-surface p-5 sm:p-7"
        >
          <h2 className="mb-5 text-lg font-bold tracking-tight text-foreground sm:text-xl">
            {t("store.whyBuyFromSellers")}
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-muted/40 p-4">
              <ShieldCheck className="mb-2.5 h-5 w-5 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">
                {t("store.safeSecurityTitle")}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {t("store.safeSecurityDesc")}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted/40 p-4">
              <Zap className="mb-2.5 h-5 w-5 text-accent" />
              <h3 className="text-sm font-semibold text-foreground">
                {t("store.instantDeliveryTitle")}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {t("store.instantDeliveryDesc")}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted/40 p-4">
              <Star className="mb-2.5 h-5 w-5 text-[var(--status-star)]" />
              <h3 className="text-sm font-semibold text-foreground">
                {t("store.verifiedQualityTitle")}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {t("store.verifiedQualityDesc")}
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
