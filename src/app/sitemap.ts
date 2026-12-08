import type { MetadataRoute } from "next";
import { legalApproved, siteUrl } from "@/lib/site";
import { infoPages, type InfoSlug } from "@/content/infoPages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const contentRoutes: InfoSlug[] = ["safety", "support", "privacy", "terms", "account-deletion"];
  const legalRoutes = new Set<InfoSlug>(["privacy", "terms", "account-deletion"]);
  const indexableContentRoutes = contentRoutes
    .filter((slug) => !infoPages.en[slug].draft && !infoPages.roman[slug].draft)
    .filter((slug) => !legalRoutes.has(slug) || legalApproved)
    .map((slug) => `/${slug}`);
  const pairs = ["", ...indexableContentRoutes];
  return pairs.flatMap((route, index) => {
    const english = `${siteUrl}${route}`;
    const roman = `${siteUrl}/roman-urdu${route}`;
    const shared = {
      changeFrequency: index === 0 ? "weekly" as const : "monthly" as const,
      priority: index === 0 ? 1 : 0.5,
      alternates: { languages: { "en-PK": english, "ur-Latn-PK": roman } },
    };
    return [{ url: english, ...shared }, { url: roman, ...shared, priority: index === 0 ? 0.9 : 0.45 }];
  });
}
