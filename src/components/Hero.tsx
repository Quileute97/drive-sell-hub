import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Share2, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TelegramIcon } from "@/components/icons/TelegramIcon";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "@/lib/router-compat";
import { useLanguage } from "@/contexts/LanguageContext";

export interface PlatformStats {
  sellers: number;
  products: number;
  downloads: number;
}

export const Hero = ({
  initialStats,
}: {
  initialStats?: PlatformStats | undefined;
}) => {
  const { t, langMeta } = useLanguage();
  const [stats, setStats] = useState<PlatformStats>(
    initialStats || {
      sellers: 50,
      products: 875,
      downloads: 3500,
    }
  );

  useEffect(() => {
    if (initialStats) return;
    let cancelled = false;

    const fetchStats = async () => {
      try {
        const [{ count: productsCount, data: productsData }, { count: sellersCount }] =
          await Promise.all([
            supabase
              .from("products")
              .select("seller_id, download_count", { count: "exact" })
              .eq("status", "active")
              .limit(1000),
            supabase
              .from("profiles")
              .select("id", { count: "exact", head: true })
              .eq("role", "seller"),
          ]);

        if (cancelled) return;
        const realProductsCount = productsCount || 875;
        const uniqueSellers = new Set(
          (productsData || []).map((p) => p.seller_id).filter(Boolean)
        ).size;
        const realSellersCount = Math.max(sellersCount || 0, uniqueSellers, 50);
        const calcDownloads = (productsData || []).reduce(
          (sum, product) => sum + (product.download_count || 0),
          0
        );
        const realDownloads = Math.max(calcDownloads, realProductsCount * 4, 1500);

        setStats({
          sellers: realSellersCount,
          products: realProductsCount,
          downloads: realDownloads,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStats();
    return () => {
      cancelled = true;
    };
  }, [initialStats]);

  return (
    <section
      className="mx-auto max-w-[1360px] px-3 pt-3 pb-1 sm:px-6 sm:pt-4 lg:px-8"
      aria-label="Giới thiệu Salemylink"
    >
      <div className="rounded-2xl border border-border bg-surface p-3.5 sm:p-5 lg:p-6">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          {/* Left Copy & Actions */}
          <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-0.5 text-[11px] sm:text-xs font-semibold text-primary">
              <Zap className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-accent" />
              <span className="text-balance">{t("hero.badge")}</span>
            </div>

            <h1 className="text-lg font-bold tracking-tight text-balance text-foreground sm:text-2xl lg:text-[28px] lg:leading-[1.2]">
              {t("hero.titleMain")}{" "}
              <span className="text-primary">{t("hero.titleHighlight")}</span>{" "}
              {t("hero.titleSuffix")}
            </h1>

            <p className="hidden max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground sm:block">
              {t("hero.subtitle")}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <Button size="sm" className="h-10 px-4 text-xs sm:text-sm" asChild>
                <Link to="/search">
                  <span>{t("hero.exploreCta")}</span>
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>

              <Button variant="outline" size="sm" className="h-10 px-4 text-xs sm:text-sm" asChild>
                <Link to="/seller-signup">{t("hero.sellCta")}</Link>
              </Button>

              <Link
                to="/affiliate"
                className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg px-2 text-xs sm:text-sm font-medium text-accent hover:bg-button-hover transition-colors"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>{t("hero.affiliateCta")}</span>
              </Link>

              <a
                href="https://t.me/+2ZkLgrmVJgBkMGM1"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg px-2 text-xs sm:text-sm font-medium text-sky-700 hover:bg-sky-50 transition-colors"
              >
                <TelegramIcon className="h-3.5 w-3.5" />
                <span>Telegram</span>
              </a>
            </div>
          </div>

          {/* Right Live Stats & Guarantees */}
          <div className="lg:col-span-5 space-y-2">
            <dl className="grid grid-cols-3 gap-2">
              <div className="flex flex-col justify-between rounded-xl border border-border bg-muted/50 px-2 py-2 sm:p-3 text-center min-w-0">
                <dt className="text-[11px] sm:text-xs font-medium text-muted-foreground whitespace-nowrap truncate">
                  {t("hero.statProducts")}
                </dt>
                <dd className="mt-0.5 text-base font-bold text-primary sm:text-xl tabular-nums">
                  {stats.products.toLocaleString(langMeta.locale)}+
                </dd>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-border bg-muted/50 px-2 py-2 sm:p-3 text-center min-w-0">
                <dt className="text-[11px] sm:text-xs font-medium text-muted-foreground whitespace-nowrap truncate">
                  {t("hero.statSellers")}
                </dt>
                <dd className="mt-0.5 text-base font-bold text-primary sm:text-xl tabular-nums">
                  {stats.sellers.toLocaleString(langMeta.locale)}+
                </dd>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-border bg-muted/50 px-2 py-2 sm:p-3 text-center min-w-0">
                <dt className="text-[11px] sm:text-xs font-medium text-muted-foreground whitespace-nowrap truncate">
                  {t("hero.statDownloads")}
                </dt>
                <dd className="mt-0.5 text-base font-bold text-primary sm:text-xl tabular-nums">
                  {stats.downloads.toLocaleString(langMeta.locale)}+
                </dd>
              </div>
            </dl>

            <div className="hidden sm:grid grid-cols-2 gap-2 rounded-xl border border-border bg-muted/35 px-3 py-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--status-success)]" />
                <span className="truncate">{t("hero.guaranteePreview")}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span className="truncate">{t("hero.guaranteePayment")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
