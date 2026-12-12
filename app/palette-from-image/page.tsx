import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("palette-from-image");

export default function Page() {
    return <CatalogToolPage slug="palette-from-image" />;
}
