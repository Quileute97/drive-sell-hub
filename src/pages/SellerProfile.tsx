import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  ExternalLink,
  Eye,
  Package,
  Search,
  Star,
  Store,
  Tag,
  X,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FollowButton } from "@/components/FollowButton";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { ProductCard, type ProductCardData } from "@/components/ProductCard";
import { EmptyState, ErrorState, ProductGridSkeleton } from "@/components/States";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { Link, useParams, useSearchParams } from "@/lib/router-compat";
import {
  fetchSellerBySlugOrId,
  getSellerSlug,
  type SellerProfileData,
} from "@/lib/sellerUtils";
import { sanitizeImageArray, sanitizeImageUrl } from "@/lib/productImages";
import { fixVietnameseEncoding } from "@/lib/vietnameseText";
import { useLanguage } from "@/contexts/LanguageContext";

interface SellerStats {
  totalProducts: number;
  totalDownloads: number;
  totalViews: number;
  avgRating: number;
  totalReviews: number;
}

interface StoreTagItem {
  tag: string;
  key: string;
  count: number;
}

const DEFAULT_VISIBLE_TAGS = 24;
const SELLER_PAGE_SIZE = 24;

function normalizeTagKey(tag: string): string {
  return tag.trim().toLowerCase();
}

function computeStoreTags(items: ProductCardData[]): StoreTagItem[] {
  const tagMap = new Map<string, StoreTagItem>();
  for (const product of items) {
    if (!Array.isArray(product.tags) || product.tags.length === 0) continue;
    const seenInProduct = new Set<string>();
    for (const rawTag of product.tags) {
      if (typeof rawTag !== "string") continue;
      const cleaned = rawTag.trim();
      if (!cleaned) continue;
      const key = normalizeTagKey(cleaned);
      if (seenInProduct.has(key)) continue;
      seenInProduct.add(key);

      const existing = tagMap.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        tagMap.set(key, { tag: cleaned, key, count: 1 });
      }
    }
  }

  return Array.from(tagMap.values()).sort(
    (a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "vi")
  );
}

function computeSellerStats(items: any[]): SellerStats {
  if (!items || items.length === 0) {
    return {
      totalProducts: 0,
      totalDownloads: 0,
      totalViews: 0,
      avgRating: 0,
      totalReviews: 0,
    };
  }
  const totalDownloads = items.reduce(
    (sum, p) => sum + (Number(p.download_count) || 0),
    0
  );
  const totalViews = items.reduce(
    (sum, p) => sum + (Number(p.view_count) || 0),
    0
  );
  let weightedRating = 0;
  let totalReviews = 0;
  for (const p of items) {
    const rc = Number(p.rating_count) || 0;
    const ra = Number(p.rating_average) || 0;
    if (rc > 0 && ra > 0) {
      weightedRating += rc * ra;
      totalReviews += rc;
    }
  }
  return {
    totalProducts: items.length,
    totalDownloads,
    totalViews,
    avgRating: totalReviews > 0 ? weightedRating / totalReviews : 0,
    totalReviews,
  };
}

export default function SellerProfile({
  initialSeller,
  initialProducts,
}: {
  initialSeller?: SellerProfileData | null;
  initialProducts?: any[];
}) {
  const { slug, sellerId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { t, langMeta } = useLanguage();
  const sellerParam = decodeURIComponent((slug || sellerId || "").trim());

  const [seller, setSeller] = useState<SellerProfileData | null>(
    initialSeller || null
  );
  const [products, setProducts] = useState<ProductCardData[]>(() =>
    (initialProducts || []).map((p: any) => ({
      ...p,
      thumbnail_url: sanitizeImageUrl(p.thumbnail_url),
      images: sanitizeImageArray(p.images),
    }))
  );
  const [loading, setLoading] = useState(!initialSeller);
  const [sortBy, setSortBy] = useState<"popular" | "newest" | "rating">("popular");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllTags, setShowAllTags] = useState(false);

  const rawTagParam = (searchParams.get("tag") || "").trim();
  const selectedTagKey = normalizeTagKey(rawTagParam);
  const rawPage = Number(searchParams.get("page"));
  const currentPage = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;

  useEffect(() => {
    if (!sellerParam) {
      setLoading(false);
      return;
    }

    // If SSR already loaded the matching seller & products, avoid redundant loading flash
    const ssrMatch =
      initialSeller &&
      (initialSeller.user_id === sellerParam ||
        getSellerSlug(initialSeller) === sellerParam);

    if (ssrMatch) {
      setSeller(initialSeller);
      setProducts(
        (initialProducts || []).map((p: any) => ({
          ...p,
          thumbnail_url: sanitizeImageUrl(p.thumbnail_url),
          images: sanitizeImageArray(p.images),
        }))
      );
      setLoading(false);
      return;
    }

    let cancelled = false;
    const loadSeller = async () => {
      try {
        setLoading(true);
        const foundSeller = await fetchSellerBySlugOrId(sellerParam);
        if (cancelled) return;
        if (!foundSeller) {
          setSeller(null);
          setProducts([]);
          setLoading(false);
          return;
        }
        setSeller(foundSeller);

        const { data: productsData, error: productsError } = await supabase
          .from("products")
          .select(
            `
            id, slug, title, short_description, description, price, original_price,
            thumbnail_url, images, google_drive_link, download_only_link, read_only,
            file_format, file_size, tags, seller_id, rating_average, rating_count,
            download_count, view_count, created_at,
            profiles!products_seller_id_fkey(user_id, full_name, avatar_url, is_verified),
            categories(id, name, slug)
          `
          )
          .eq("seller_id", foundSeller.user_id)
          .eq("status", "active")
          .order("download_count", { ascending: false });

        if (!cancelled) {
          if (productsError) throw productsError;
          setProducts(
            (productsData || []).map((p: any) => ({
              ...p,
              thumbnail_url: sanitizeImageUrl(p.thumbnail_url),
              images: sanitizeImageArray(p.images),
            })) as ProductCardData[]
          );
        }
      } catch (err) {
        console.error("Error fetching seller data:", err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadSeller();
    return () => {
      cancelled = true;
    };
  }, [sellerParam, initialSeller, initialProducts]);

  const stats = useMemo(() => computeSellerStats(products), [products]);
  const storeTags = useMemo(() => computeStoreTags(products), [products]);

  const selectedTagLabel = useMemo(() => {
    if (!selectedTagKey) return "";
    const match = storeTags.find((t) => t.key === selectedTagKey);
    return match ? match.tag : rawTagParam;
  }, [selectedTagKey, storeTags, rawTagParam]);

  const visibleTags = useMemo(() => {
    if (showAllTags || storeTags.length <= DEFAULT_VISIBLE_TAGS) {
      return storeTags;
    }
    const sliced = storeTags.slice(0, DEFAULT_VISIBLE_TAGS);
    if (selectedTagKey && !sliced.some((t) => t.key === selectedTagKey)) {
      const activeItem = storeTags.find((t) => t.key === selectedTagKey);
      if (activeItem) return [...sliced, activeItem];
    }
    return sliced;
  }, [storeTags, showAllTags, selectedTagKey]);

  const handleSelectTag = (tag: string | null) => {
    const nextKey = tag ? normalizeTagKey(tag) : "";
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete("page");
        if (!nextKey || nextKey === selectedTagKey) {
          next.delete("tag");
        } else {
          next.set("tag", tag!.trim());
        }
        return next;
      },
      { replace: true }
    );
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    if (selectedTagKey || currentPage > 1) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete("tag");
          next.delete("page");
          return next;
        },
        { replace: true }
      );
    }
  };

  const filteredAndSortedProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = products.filter((p) => {
      if (selectedTagKey) {
        const hasTag =
          Array.isArray(p.tags) &&
          p.tags.some(
            (t) => typeof t === "string" && normalizeTagKey(t) === selectedTagKey
          );
        if (!hasTag) return false;
      }

      if (normalizedQuery) {
        const inTitle = (p.title || "").toLowerCase().includes(normalizedQuery);
        const inDesc = (p.short_description || "")
          .toLowerCase()
          .includes(normalizedQuery);
        const inCat = (p.categories?.name || "")
          .toLowerCase()
          .includes(normalizedQuery);
        const inTags =
          Array.isArray(p.tags) &&
          p.tags.some(
            (t) =>
              typeof t === "string" && t.toLowerCase().includes(normalizedQuery)
          );
        if (!inTitle && !inDesc && !inCat && !inTags) return false;
      }

      return true;
    });

    const copy = [...filtered];
    if (sortBy === "rating") {
      copy.sort(
        (a, b) =>
          (Number(b.rating_average) || 0) - (Number(a.rating_average) || 0)
      );
    } else if (sortBy === "newest") {
      copy.sort(
        (a: any, b: any) =>
          new Date(b.created_at || 0).getTime() -
          new Date(a.created_at || 0).getTime()
      );
    } else {
      copy.sort(
        (a, b) =>
          (Number(b.download_count) || 0) - (Number(a.download_count) || 0)
      );
    }
    return copy;
  }, [products, selectedTagKey, searchQuery, sortBy]);

  const formatJoinDate = (dateString?: string | null) => {
    if (!dateString) return t("store.trustedShop");
    const d = new Date(dateString);
    if (Number.isNaN(d.getTime())) return t("store.trustedShop");
    return d.toLocaleDateString(langMeta.locale, {
      year: "numeric",
      month: "long",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 space-y-6">
          <div className="h-5 w-52 animate-pulse rounded bg-muted" />
          <div className="h-44 w-full animate-pulse rounded-2xl bg-muted" />
          <ProductGridSkeleton count={6} />
        </main>
        <Footer />
      </div>
    );
  }

  if (!seller) {
    return (
      <div className="min-h-screen bg-background">
        <SEO
          title={t("store.sellerNotFound")}
          description={t("store.sellerNotFoundDesc")}
          noindex
        />
        <Header />
        <main className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
          <ErrorState
            title={t("store.sellerNotFound")}
            description={t("store.sellerNotFoundDesc")}
            action={
              <div className="flex flex-wrap justify-center gap-2">
                <Button asChild>
                  <Link to="/nguoi-ban">{t("store.viewAllSellers")}</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/">{t("common.backToHome")}</Link>
                </Button>
              </div>
            }
          />
        </main>
        <Footer />
      </div>
    );
  }

  const sellerName = fixVietnameseEncoding(seller.full_name || "Người bán");
  const sellerSlug = getSellerSlug({
    full_name: sellerName,
    user_id: seller.user_id,
  });
  const siteUrl = "https://salemylink.com";
  const sellerUrl = `${siteUrl}/nguoi-ban/${sellerSlug}`;

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={
          selectedTagLabel
            ? `${sellerName} - Tag #${selectedTagLabel} | Salemylink`
            : `${sellerName} - Gian hàng người bán | Salemylink`
        }
        description={`Khám phá ${stats.totalProducts} sản phẩm digital từ ${sellerName}. ${stats.totalDownloads} lượt tải${
          stats.avgRating > 0
            ? `, đánh giá ${stats.avgRating.toFixed(1)}/5 sao`
            : ""
        }. Mua ngay tại Salemylink.com.`}
        keywords={`${sellerName}${
          selectedTagLabel ? `, ${selectedTagLabel}` : ""
        }, cửa hàng, người bán, sản phẩm digital, Salemylink, ebook, tài liệu`}
        url={sellerUrl}
        image={seller.avatar_url || undefined}
      />
      <Header />

      <main className="mx-auto max-w-[1360px] px-3 py-4 sm:px-6 sm:py-6 lg:px-8 space-y-5">
        <Breadcrumb
          items={
            selectedTagLabel
              ? [
                  { label: t("nav.sellers"), href: "/nguoi-ban" },
                  { label: sellerName, href: `/nguoi-ban/${sellerSlug}` },
                  { label: `#${selectedTagLabel}` },
                ]
              : [
                  { label: t("nav.sellers"), href: "/nguoi-ban" },
                  { label: sellerName },
                ]
          }
        />

        {/* Seller Profile Header Card */}
        <section
          aria-label="Thông tin người bán"
          className="rounded-2xl border border-border bg-surface p-5 sm:p-7"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4 min-w-0">
              <Avatar className="size-16 sm:size-20 shrink-0 ring-2 ring-border">
                {seller.avatar_url && (
                  <AvatarImage
                    src={seller.avatar_url}
                    alt={sellerName}
                    className="object-cover"
                  />
                )}
                <AvatarFallback className="bg-secondary text-lg font-bold text-primary">
                  {sellerName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="break-words [overflow-wrap:anywhere] text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {sellerName}
                  </h1>
                  <VerifiedBadge verified={seller.is_verified} size="md" />
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{t("store.joinedSince", { date: formatJoinDate(seller.created_at) })}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <FollowButton sellerId={seller.user_id} showCount />
            </div>
          </div>

          {/* 4 Stat Tiles */}
          <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-5 sm:grid-cols-4">
            <div className="min-w-0 rounded-xl border border-border bg-muted/40 p-3.5 text-center">
              <dt className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <Package className="h-3.5 w-3.5 text-primary" />
                <span>{t("store.statProducts")}</span>
              </dt>
              <dd className="mt-1 text-xl font-bold text-primary sm:text-2xl tabular-nums">
                {stats.totalProducts}
              </dd>
            </div>

            <div className="min-w-0 rounded-xl border border-border bg-muted/40 p-3.5 text-center">
              <dt className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <Star className="h-3.5 w-3.5 text-[var(--status-star)]" />
                <span>{t("store.statAvgRating")}</span>
              </dt>
              <dd className="mt-1 flex items-center justify-center gap-1 text-xl font-bold text-foreground sm:text-2xl tabular-nums">
                <span>
                  {stats.totalReviews > 0 ? stats.avgRating.toFixed(1) : "—"}
                </span>
                {stats.totalReviews > 0 && (
                  <Star className="h-4 w-4 fill-[var(--status-star)] text-[var(--status-star)]" />
                )}
              </dd>
            </div>

            <div className="min-w-0 rounded-xl border border-border bg-muted/40 p-3.5 text-center">
              <dt className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <Download className="h-3.5 w-3.5 text-primary" />
                <span>{t("store.statDownloads")}</span>
              </dt>
              <dd className="mt-1 text-xl font-bold text-foreground sm:text-2xl tabular-nums">
                {stats.totalDownloads.toLocaleString(langMeta.locale)}
              </dd>
            </div>

            <div className="min-w-0 rounded-xl border border-border bg-muted/40 p-3.5 text-center">
              <dt className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <Eye className="h-3.5 w-3.5 text-primary" />
                <span>{t("store.statViews")}</span>
              </dt>
              <dd className="mt-1 text-xl font-bold text-foreground sm:text-2xl tabular-nums">
                {stats.totalViews.toLocaleString(langMeta.locale)}
              </dd>
            </div>
          </dl>
        </section>

        {/* Store Tags Section (WordPress Category Tag Cloud style) */}
        {storeTags.length > 0 && (
          <section
            aria-labelledby="store-tags-heading"
            className="rounded-2xl border border-border bg-surface p-4 sm:p-5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-primary" />
                <h2
                  id="store-tags-heading"
                  className="text-sm font-semibold text-foreground sm:text-base"
                >
                  {t("store.storeTagsTitle")}
                </h2>
                <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground tabular-nums">
                  {t("store.tagsCount", { count: storeTags.length })}
                </span>
              </div>

              {selectedTagKey && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSelectTag(null)}
                  className="h-8 gap-1 px-2.5 text-xs text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>{t("store.clearTagFilter")}</span>
                </Button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleSelectTag(null)}
                aria-pressed={!selectedTagKey}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  !selectedTagKey
                    ? "border-primary bg-primary text-primary-foreground shadow-xs"
                    : "border-border bg-background/60 text-foreground hover:border-primary/40 hover:bg-button-hover hover:text-primary"
                }`}
              >
                <span>{t("store.all")}</span>
                <span
                  className={`tabular-nums text-[11px] ${
                    !selectedTagKey
                      ? "text-primary-foreground/85"
                      : "text-muted-foreground"
                  }`}
                >
                  {products.length}
                </span>
              </button>

              {visibleTags.map(({ tag, key, count }) => {
                const isActive = selectedTagKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectTag(tag)}
                    aria-pressed={isActive}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      isActive
                        ? "border-primary bg-primary text-primary-foreground shadow-xs"
                        : "border-border bg-background/60 text-foreground hover:border-primary/40 hover:bg-button-hover hover:text-primary"
                    }`}
                  >
                    <span>#{tag}</span>
                    <span
                      className={`tabular-nums text-[11px] ${
                        isActive
                          ? "text-primary-foreground/85"
                          : "text-muted-foreground"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}

              {storeTags.length > DEFAULT_VISIBLE_TAGS && (
                <button
                  type="button"
                  onClick={() => setShowAllTags((prev) => !prev)}
                  className="inline-flex min-h-9 items-center gap-1 rounded-full border border-dashed border-border px-3 py-1 text-xs font-medium text-primary transition-colors hover:border-primary/50 hover:bg-secondary/60"
                >
                  {showAllTags ? (
                    <>
                      <span>{t("store.collapse")}</span>
                      <ChevronUp className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      <span>
                        {t("store.moreTags", { count: storeTags.length - DEFAULT_VISIBLE_TAGS })}
                      </span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              )}
            </div>

            {selectedTagLabel && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5 text-xs text-muted-foreground">
                <span>
                  {t("store.filteringByTag", {
                    count: filteredAndSortedProducts.length,
                    tag: selectedTagLabel,
                  })}
                </span>
                <Link
                  to={`/tag/${encodeURIComponent(selectedTagLabel.trim().toLowerCase())}`}
                  className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                >
                  <span>{t("store.viewTagSitewide", { tag: selectedTagLabel })}</span>
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>
            )}
          </section>
        )}

        {/* Seller Products Section */}
        <section aria-labelledby="seller-products-heading" className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2
              id="seller-products-heading"
              className="flex items-center gap-2 text-lg font-bold tracking-tight text-foreground sm:text-xl"
            >
              <Store className="h-5 w-5 shrink-0 text-primary" />
              <span className="min-w-0 break-words">
                {selectedTagLabel
                  ? `#${selectedTagLabel} (${filteredAndSortedProducts.length})`
                  : `${t("store.productsOf", { name: sellerName })} (${filteredAndSortedProducts.length})`}
              </span>
            </h2>

            {products.length > 0 && (
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative w-full sm:w-[230px]">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t("store.searchInStore")}
                    aria-label={t("store.searchInStore")}
                    className="h-11 pl-9 pr-8 text-sm sm:h-10"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label={t("store.clearSearch")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {products.length > 1 && (
                  <Select
                    value={sortBy}
                    onValueChange={(v) =>
                      setSortBy(v as "popular" | "newest" | "rating")
                    }
                  >
                    <SelectTrigger
                      aria-label={t("store.sortLabel")}
                      className="h-11 w-full sm:h-10 sm:w-[175px]"
                    >
                      <SelectValue placeholder={t("common.sort")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="popular">{t("store.sortPopular")}</SelectItem>
                      <SelectItem value="newest">{t("store.sortNewest")}</SelectItem>
                      <SelectItem value="rating">{t("store.sortRating")}</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </div>
            )}
          </div>

          {products.length === 0 ? (
            <EmptyState
              icon={Package}
              title={t("store.emptyStoreTitle")}
              description={t("store.emptyStoreDesc")}
              action={
                <Button variant="outline" asChild>
                  <Link to="/search">{t("store.exploreOtherDocs")}</Link>
                </Button>
              }
            />
          ) : filteredAndSortedProducts.length === 0 ? (
            <EmptyState
              icon={Tag}
              title={t("store.noMatchingDocsTitle")}
              description={
                selectedTagLabel
                  ? t("store.noMatchingDocsTagDesc", { tag: selectedTagLabel })
                  : t("store.noMatchingDocsSearchDesc", { query: searchQuery.trim() })
              }
              action={
                <Button variant="outline" onClick={clearAllFilters}>
                  {t("store.viewAllStoreProducts")}
                </Button>
              }
            />
          ) : (() => {
            const totalPages = Math.max(
              1,
              Math.ceil(filteredAndSortedProducts.length / SELLER_PAGE_SIZE)
            );
            const safePage = Math.min(currentPage, totalPages);
            const startIdx = (safePage - 1) * SELLER_PAGE_SIZE;
            const paginatedProducts = filteredAndSortedProducts.slice(
              startIdx,
              startIdx + SELLER_PAGE_SIZE
            );

            const buildSellerPageHref = (targetPage: number) => {
              const next = new URLSearchParams();
              if (selectedTagLabel) next.set("tag", selectedTagLabel);
              if (targetPage > 1) next.set("page", String(targetPage));
              const qs = next.toString();
              return `/nguoi-ban/${sellerSlug}${qs ? `?${qs}` : ""}`;
            };

            return (
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 md:grid-cols-3 xl:grid-cols-4 lg:gap-4">
                  {paginatedProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      hideSeller
                      loading={index < 4 ? "eager" : "lazy"}
                      fetchPriority={index < 2 ? "high" : "auto"}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <nav
                    aria-label="Phân trang cửa hàng"
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3"
                  >
                    <span className="text-xs sm:text-sm text-muted-foreground tabular-nums">
                      {t("common.pageOf", { page: safePage, total: totalPages })}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {safePage > 1 ? (
                        <Button variant="outline" size="sm" asChild className="h-10 px-3">
                          <Link to={buildSellerPageHref(safePage - 1)}>
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            <span>{t("common.prev")}</span>
                          </Link>
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" disabled className="h-10 px-3">
                          <ChevronLeft className="h-4 w-4 mr-1" />
                          <span>{t("common.prev")}</span>
                        </Button>
                      )}

                      {Array.from({ length: totalPages })
                        .slice(
                          Math.max(0, safePage - 3),
                          Math.min(totalPages, safePage + 2)
                        )
                        .map((_, idx) => {
                          const start = Math.max(0, safePage - 3);
                          const pageNum = start + idx + 1;
                          const isCurrent = pageNum === safePage;
                          return (
                            <Button
                              key={pageNum}
                              variant={isCurrent ? "default" : "outline"}
                              size="sm"
                              asChild
                              className={
                                isCurrent
                                  ? "h-10 min-w-10 px-2.5 tabular-nums"
                                  : "hidden sm:inline-flex h-10 min-w-10 px-2.5 tabular-nums"
                              }
                            >
                              <Link
                                to={buildSellerPageHref(pageNum)}
                                aria-current={isCurrent ? "page" : undefined}
                              >
                                {pageNum}
                              </Link>
                            </Button>
                          );
                        })}

                      {safePage < totalPages ? (
                        <Button variant="outline" size="sm" asChild className="h-10 px-3">
                          <Link to={buildSellerPageHref(safePage + 1)}>
                            <span>{t("common.next")}</span>
                            <ChevronRight className="h-4 w-4 ml-1" />
                          </Link>
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" disabled className="h-10 px-3">
                          <span>{t("common.next")}</span>
                          <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                      )}
                    </div>
                  </nav>
                )}
              </div>
            );
          })()}
        </section>
      </main>

      <Footer />
    </div>
  );
}
