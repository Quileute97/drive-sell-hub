import { createFileRoute, redirect } from "@tanstack/react-router";
import { getGuideBySlug } from "@/data/guides";

export const Route = createFileRoute("/guides/$slug")({
  beforeLoad: ({ params }) => {
    // Resolve alias slugs directly to canonical guide slug in 1 hop (avoids /guides/alias -> /huong-dan/alias -> /huong-dan/canonical chain)
    const guide = getGuideBySlug(params.slug);
    throw redirect({
      to: "/huong-dan/$slug",
      params: { slug: guide ? guide.slug : params.slug },
      statusCode: 301,
    });
  },
});
