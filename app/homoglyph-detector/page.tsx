import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("homoglyph-detector");

export default function Page() {
    return <CatalogToolPage slug="homoglyph-detector" />;
}
