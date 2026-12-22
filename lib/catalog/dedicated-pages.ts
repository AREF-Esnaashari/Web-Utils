import implementedCatalogSlugs from "@/lib/constants/implemented-catalog-slugs.json";

// Catalog slugs that have their own dedicated route under app/<slug>/ instead of
// the generic catalog page: every implemented catalog tool.
export const DEDICATED_CATALOG_PAGES = new Set<string>(implementedCatalogSlugs);
