import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /_next/ holds the CSS and JS Google needs to render pages; only block the API.
      disallow: ["/api/"],
    },
    sitemap: "https://www.americacartransport.com/sitemap.xml",
  };
}
