import type { LucideIcon } from "lucide-react";
import { AlertCircle, RefreshCw, SearchX } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

/* ---------------------------------------------------------------- */
/* Loading skeleton                                                   */
/* ---------------------------------------------------------------- */

export const ProductCardSkeleton = () => (
  <div
    className="flex h-full flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-border bg-card p-2.5 sm:p-3"
    aria-busy="true"
  >
    <div className="aspect-[3/4] w-full animate-pulse rounded-lg bg-[#f1f5f9] dark:bg-muted" />
    <div className="mt-2.5 flex gap-1.5">
      <div className="h-5 w-20 animate-pulse rounded-full bg-muted" />
      <div className="h-5 w-12 animate-pulse rounded-full bg-muted" />
    </div>
    <div className="mt-2 h-4 w-11/12 animate-pulse rounded bg-muted" />
    <div className="mt-1.5 h-4 w-2/3 animate-pulse rounded bg-muted" />
    <div className="mt-2 hidden sm:block h-3.5 w-full animate-pulse rounded bg-muted" />
    <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-2.5">
      <div className="h-5 w-20 animate-pulse rounded bg-muted" />
      <div className="h-9 w-24 animate-pulse rounded-lg bg-muted" />
    </div>
  </div>
);

export const ProductGridSkeleton = ({
  count = 6,
  className,
}: {
  count?: number;
  className?: string;
}) => (
  <div
    aria-hidden="true"
    className={cn("grid grid-cols-2 gap-2.5 sm:gap-3.5 md:grid-cols-3 xl:grid-cols-4 lg:gap-4", className)}
  >
    {Array.from({ length: count }).map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
);

/* ---------------------------------------------------------------- */
/* Empty state                                                        */
/* ---------------------------------------------------------------- */

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState = ({
  icon: Icon = SearchX,
  title,
  description,
  action,
  className,
}: EmptyStateProps) => (
  <section
    className={cn(
      "flex flex-col items-center justify-center rounded-2xl border border-border bg-surface px-6 py-14 text-center",
      className
    )}
  >
    <div className="flex size-12 items-center justify-center rounded-2xl bg-muted">
      <Icon className="h-6 w-6 text-muted-foreground" />
    </div>
    <h2 className="mt-4 text-lg font-semibold text-balance text-foreground">{title}</h2>
    {description && (
      <p className="mt-1.5 max-w-md text-sm text-pretty text-muted-foreground">{description}</p>
    )}
    {action && <div className="mt-5">{action}</div>}
  </section>
);

/* ---------------------------------------------------------------- */
/* Error state                                                        */
/* ---------------------------------------------------------------- */

interface ErrorStateProps {
  title?: string | undefined;
  description?: string | undefined;
  onRetry?: (() => void) | undefined;
  showHomeLink?: boolean | undefined;
  action?: React.ReactNode | undefined;
  className?: string | undefined;
}

export const ErrorState = ({
  title,
  description,
  onRetry,
  showHomeLink = true,
  action,
  className,
}: ErrorStateProps) => {
  const { t } = useLanguage();
  const resolvedTitle = title ?? t("states.errorDefaultTitle");
  const resolvedDesc = description ?? t("states.errorDefaultDesc");

  return (
    <section
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-border bg-surface px-6 py-14 text-center",
        className
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-2xl bg-[var(--tint-danger-bg)]">
        <AlertCircle className="h-6 w-6 text-[var(--status-danger)]" />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-balance text-foreground">{resolvedTitle}</h2>
      <p className="mt-1.5 max-w-md text-sm text-pretty text-muted-foreground">{resolvedDesc}</p>
      {(action || onRetry || showHomeLink) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {action}
          {onRetry && (
            <Button className="min-h-10" onClick={onRetry}>
              <RefreshCw className="h-4 w-4" />
              <span>{t("states.retry")}</span>
            </Button>
          )}
          {showHomeLink && !action && (
            <Button variant="outline" className="min-h-10" asChild>
              <Link to="/">{t("common.backToHome")}</Link>
            </Button>
          )}
        </div>
      )}
    </section>
  );
};
