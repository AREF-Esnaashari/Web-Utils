export const CATALOG_CATEGORY_IDS = [
    "pdf",
    "images",
    "audio",
    "developer",
    "data",
    "text",
    "design",
    "calc",
    "security",
    "business",
    "social",
    "files",
] as const;

export type CatalogCategoryId = (typeof CATALOG_CATEGORY_IDS)[number];

export interface CatalogEntry {
    slug: string;
    name: string;
    description: string;
    category: CatalogCategoryId;
}

import catalogData from "@/data/toolbox-catalog.json";

export const TOOLBOX_CATALOG = catalogData as CatalogEntry[];
