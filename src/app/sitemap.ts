import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/business", "/supporters", "/contact", "/privacy"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
