import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

/** Stays closed to search engines until NEXT_PUBLIC_ALLOW_INDEXING=true. */
export default function robots(): MetadataRoute.Robots {
  return site.allowIndexing
    ? { rules: { userAgent: "*", allow: "/", disallow: "/api/" } }
    : { rules: { userAgent: "*", disallow: "/" } };
}
