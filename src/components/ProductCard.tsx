import { Link } from "@/lib/router-compat";
import { Eye, ShoppingCart, Star, Store } from "lucide-react";
import { ProductThumbnail } from "@/components/ProductThumbnail";
import { WishlistButton } from "@/components/WishlistButton";
import { useQuickView } from "@/contexts/QuickViewContext";
import { useCart } from "@/hooks/useCart";
import { isFreeProduct } from "@/lib/productAccess";
import {
  SHORT_LANG_LABELS,
  formatMoneyVnd,
  getShortSummary,
  inferProductLanguage,
} from "@/lib/productQuery";
import { getSellerSlug } from "@/lib/sellerUtils";
import { fixVietnameseEncoding } from "@/lib/vietnameseText";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { getLocalizedCategoryName, getLocalizedDocLanguage } from "@/lib/i18n/helpers";

export interface ProductCardData {
  id: string;
  slug: string;
  title: string;
  short_description?: string | null;
  description?: string | null;
  price: number;
  original_price?: number | null;
  thumbnail_url?: string | null;
  images?: string[] | null;
  google_drive_link: string;
  download_only_link?: string | null;
  read_only?: boolean | null;
  download_count?: number | null;
  view_count?: number | null;
  rating_average?: number | null;
  rating_count?: number | null;
  file_format?: string | null;
  file_size?: string | null;
  language?: string | null;
  seller_id?: string | null;
  tags?: string[] | null;
  profiles?: {
    user_id?: string | null;
    full_name?: string | null;
    avatar_url?: string | null;
    is_verified?: boolean | null;
  } | null;
  categories?: {
    id?: string;
    name: string;
    slug: string;
  } | null;
}

interface ProductCardProps {
  product: ProductCardData;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  hotRank?: number;
  hideSeller?: boolean;
  hideCategory?: boolean;
  className?: string;
}

export const ProductCard = ({
  product,
  loading = "lazy",
  fetchPriority = "auto",
  hotRank,
  hideSeller = false,
  hideCategory = false,
  className,
}: ProductCardProps) => {
  const { openQuickView } = useQuickView();
  const { addToCart } = useCart();
  const { t } = useLanguage();

  const isFree = isFreeProduct(product.price);
  const title = fixVietnameseEncoding(product.title);
  const summary = getShortSummary(product.short_description, product.description, 150);
  const discount =
    product.original_price && product.original_price > product.price
      ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
      : 0;

  const formatLabel = (product.file_format || "PDF").toUpperCase();
  const langCode = inferProductLanguage(product);
  const langLabel = getLocalizedDocLanguage(langCode, t);
  const sellerName = fixVietnameseEncoding(product.profiles?.full_name || t("product.seller"));
  const sellerId = product.profiles?.user_id || product.seller_id || "";
  const sellerHref = sellerId
    ? `/nguoi-ban/${getSellerSlug({ full_name: sellerName, user_id: sellerId })}`
    : "/nguoi-ban";

  return (
    <article
      className={cn(
        "group relative flex h-full min-w-0 flex-col rounded-xl sm:rounded-2xl border border-border bg-surface transition-all duration-200 hover:border-[var(--border-strong)] hover:shadow-md hover:-translate-y-0.5",
        className
      )}
    >
      {/* Book / PDF Cover Stage 3:4 — 100% uncropped with light gray backdrop & book shadow */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-xl sm:rounded-t-2xl bg-[#f1f5f9] dark:bg-muted/60 border-b border-border/60">
        <Link to={`/san-pham/${product.slug}`} className="block h-full w-full">
          <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]">
            <ProductThumbnail
              googleDriveLink={product.google_drive_link}
              thumbnailUrl={product.thumbnail_url || product.images?.[0] || null}
              fileFormat={product.file_format ?? ""}
              title={`${title}${product.categories ? ` - ${product.categories.name}` : ""}`}
              size={800}
              fitMode="book"
              loading={loading}
              fetchPriority={fetchPriority}
              allowIframePreview={false}
            />
          </div>
        </Link>

        {discount > 0 ? (
          <span className="pointer-events-none absolute left-2 top-2 sm:left-2.5 sm:top-2.5 inline-flex h-5 sm:h-6 items-center rounded-full border border-red-300/80 bg-white/95 px-2 text-[11px] sm:text-xs font-semibold text-red-600 shadow-sm backdrop-blur-xs">
            -{discount}%
          </span>
        ) : hotRank ? (
          <span className="pointer-events-none absolute left-2 top-2 sm:left-2.5 sm:top-2.5 inline-flex h-5 sm:h-6 items-center rounded-full border border-amber-300/90 bg-white/95 px-2 text-[11px] sm:text-xs font-semibold text-amber-700 shadow-sm backdrop-blur-xs">
            #{hotRank} Hot
          </span>
        ) : product.read_only ? (
          <span className="pointer-events-none absolute left-2 top-2 sm:left-2.5 sm:top-2.5 inline-flex h-5 sm:h-6 items-center rounded-full border border-emerald-500/40 bg-white/95 px-2 text-[11px] sm:text-xs font-semibold text-emerald-700 shadow-sm backdrop-blur-xs">
            {t("product.readOnline")}
          </span>
        ) : null}

        <WishlistButton productId={product.id} variant="floating" />
      </div>

      {/* Card Body — compact & balanced below the 3:4 cover */}
      <div className="flex min-w-0 flex-1 flex-col p-2.5 sm:p-3">
        <div className="mb-1 flex flex-wrap items-center gap-1 overflow-hidden">
          {!hideCategory && product.categories && (
            <span className="inline-flex h-5 max-w-[65%] items-center truncate rounded-full bg-secondary px-2 text-[11px] font-medium text-foreground">
              <span className="truncate">
                {getLocalizedCategoryName(product.categories.slug, product.categories.name, t)}
              </span>
            </span>
          )}
          <span className="inline-flex h-5 shrink-0 items-center rounded-full bg-muted px-1.5 text-[10px] sm:text-[11px] font-semibold text-muted-foreground">
            {formatLabel}
          </span>
          <span className="hidden sm:inline-flex items-center text-[11px] text-muted-foreground truncate">
            · {langLabel}
          </span>
        </div>

        <h3 className="line-clamp-2 min-h-[2.3rem] sm:min-h-[2.45rem] min-w-0 break-words [overflow-wrap:anywhere] text-[13px] font-semibold leading-[1.35] text-pretty text-foreground transition-colors group-hover:text-primary sm:text-[14.5px] sm:leading-[1.35]">
          <Link to={`/san-pham/${product.slug}`} className="inline focus-visible:underline">
            {title}
          </Link>
        </h3>

        {/* Short description shown cleanly on Tablet/Desktop (2 lines), hidden on mobile for product density */}
        {summary.length > 0 && (
          <p className="mt-1 hidden sm:line-clamp-2 break-words [overflow-wrap:anywhere] text-xs leading-[1.4] text-pretty text-muted-foreground">
            {summary}
          </p>
        )}

        {/* Rating + Downloads compact row */}
        <div className="mt-1 flex items-center justify-between gap-1.5 text-[11px] sm:text-xs text-muted-foreground">
          {(product.rating_count ?? 0) > 0 ? (
            <div className="flex min-w-0 items-center gap-1">
              <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 fill-[var(--status-star)] text-[var(--status-star)]" />
              <span className="font-semibold text-foreground tabular-nums">
                {Number(product.rating_average || 0).toFixed(1)}
              </span>
              <span className="truncate tabular-nums">
                ({product.rating_count})
              </span>
            </div>
          ) : (
            <span className="truncate">{t("product.newListing")}</span>
          )}
          {(product.download_count ?? 0) > 0 && (
            <span className="shrink-0 tabular-nums">
              {product.download_count} {t("product.downloadsShort")}
            </span>
          )}
        </div>

        {/* Seller row */}
        {!hideSeller && (product.profiles?.full_name || product.seller_id) && (
          <div className="mt-0.5 flex items-center text-[11px] sm:text-xs text-muted-foreground">
            <Link
              to={sellerHref}
              className="inline-flex min-h-5 min-w-0 flex-1 items-center gap-1 font-medium text-foreground/85 hover:text-primary hover:underline"
            >
              <Store className="h-3 w-3 shrink-0 text-muted-foreground" />
              <span className="truncate">{sellerName}</span>
            </Link>
          </div>
        )}

        {/* Bottom bar: Price + Actions */}
        <div className="mt-auto space-y-1.5 border-t border-border/80 pt-2">
          <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
              <span className="whitespace-nowrap text-sm sm:text-[15px] font-bold text-primary tabular-nums">
                {isFree ? t("product.free") : formatMoneyVnd(product.price)}
              </span>
              {discount > 0 && product.original_price && (
                <span className="whitespace-nowrap text-[11px] sm:text-xs text-muted-foreground line-through tabular-nums">
                  {formatMoneyVnd(product.original_price)}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {!isFree && !product.read_only && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addToCart(product.id);
                }}
                aria-label={`Thêm ${title} vào giỏ hàng`}
                className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg sm:rounded-xl bg-primary px-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary-hover sm:min-h-9 sm:px-3"
              >
                <ShoppingCart className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden min-[375px]:inline truncate">{t("product.addToCart")}</span>
                <span className="min-[375px]:hidden">{t("product.addShort")}</span>
              </button>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                openQuickView(product);
              }}
              aria-haspopup="dialog"
              aria-label={`${t("product.quickView")} ${title}`}
              className={cn(
                "inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg sm:rounded-xl border border-border-strong bg-surface px-2 text-xs font-medium text-foreground transition-colors hover:bg-button-hover sm:min-h-9",
                isFree || product.read_only ? "w-full" : "w-10 sm:w-auto sm:px-2.5"
              )}
            >
              <Eye className="h-3.5 w-3.5 shrink-0" />
              <span className={isFree || product.read_only ? "inline" : "sr-only sm:not-sr-only"}>
                {isFree && !product.read_only ? t("product.viewAndDownload") : t("product.quickView")}
              </span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
