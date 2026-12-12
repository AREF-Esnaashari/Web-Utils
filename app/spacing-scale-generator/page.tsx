import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("spacing-scale-generator");

export default function Page() {
    return <CatalogToolPage slug="spacing-scale-generator" />;
}
