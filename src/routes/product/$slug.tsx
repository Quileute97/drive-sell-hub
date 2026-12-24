import { createFileRoute, isRedirect, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const Route = createFileRoute("/product/$slug")({
  beforeLoad: async ({ params }) => {
    let targetSlug = decodeURIComponent(params.slug || "").trim().replace(/\/$/, "");

    // Resolve UUID directly to canonical product slug in 1 hop (avoids /product/uuid -> /san-pham/uuid -> /san-pham/slug chain)
    if (UUID_REGEX.test(targetSlug)) {
      try {
        const { data } = await supabase
          .from("products")
          .select("slug")
          .eq("id", targetSlug)
          .eq("status", "active")
          .maybeSingle();
        if (data?.slug) {
          targetSlug = data.slug;
        }
      } catch (err) {
        if (isRedirect(err)) throw err;
      }
    }

    throw redirect({
      to: "/san-pham/$slug",
      params: { slug: targetSlug },
      statusCode: 301,
    });
  },
});
