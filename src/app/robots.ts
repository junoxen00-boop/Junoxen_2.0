import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // Prototype protection: disallow indexing until production launch
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
