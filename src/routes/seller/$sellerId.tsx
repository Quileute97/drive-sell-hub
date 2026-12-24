import { createFileRoute, isRedirect, redirect } from "@tanstack/react-router";
import { fetchSellerBySlugOrId, getSellerSlug } from "@/lib/sellerUtils";
import { fixVietnameseEncoding } from "@/lib/vietnameseText";

export const Route = createFileRoute("/seller/$sellerId")({
  beforeLoad: async ({ params }) => {
    let targetSlug = params.sellerId;
    try {
      const seller = await fetchSellerBySlugOrId(params.sellerId);
      if (seller) {
        const canonicalSlug = getSellerSlug({
          full_name: seller.full_name ? fixVietnameseEncoding(seller.full_name) : null,
          user_id: seller.user_id,
        });
        if (canonicalSlug) targetSlug = canonicalSlug;
      }
    } catch (err) {
      if (isRedirect(err)) throw err;
    }

    throw redirect({
      to: "/nguoi-ban/$slug",
      params: { slug: targetSlug },
      statusCode: 301,
    });
  },
});
