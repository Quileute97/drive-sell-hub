import {
  Shield,
  Zap,
  DollarSign,
  FileText,
  Users,
  BarChart3,
  Globe,
  Headphones,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const featureKeys = [
  { icon: FileText, titleKey: "features.diverseTitle", descKey: "features.diverseDesc" },
  { icon: Shield, titleKey: "features.secureTitle", descKey: "features.secureDesc" },
  { icon: Zap, titleKey: "features.fastTitle", descKey: "features.fastDesc" },
  { icon: DollarSign, titleKey: "features.lowFeeTitle", descKey: "features.lowFeeDesc" },
  { icon: BarChart3, titleKey: "features.dashboardTitle", descKey: "features.dashboardDesc" },
  { icon: Users, titleKey: "features.communityTitle", descKey: "features.communityDesc" },
  { icon: Globe, titleKey: "features.globalTitle", descKey: "features.globalDesc" },
  { icon: Headphones, titleKey: "features.supportTitle", descKey: "features.supportDesc" },
] as const;

export const Features = () => {
  const { t } = useLanguage();
  return (
    <section
      className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8"
      aria-labelledby="features-heading"
    >
      <div className="mb-6">
        <h2
          id="features-heading"
          className="text-xl font-bold tracking-tight text-balance text-foreground sm:text-2xl"
        >
          {t("home.whyChoosePrefix")} <span className="text-primary">Salemylink?</span>
        </h2>
        <p className="mt-1 text-sm text-pretty text-muted-foreground">
          {t("home.whyChooseSubtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
        {featureKeys.map((feature) => (
          <div
            key={feature.titleKey}
            className="rounded-2xl border border-border bg-surface p-4 sm:p-5 transition-colors hover:border-border-strong"
          >
            <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-secondary text-primary">
              <feature.icon className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-foreground sm:text-base">
              {t(feature.titleKey)}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-pretty text-muted-foreground sm:text-sm">
              {t(feature.descKey)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
