import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("combine-pdf-and-images");

export default function Page() {
    return <CatalogToolPage slug="combine-pdf-and-images" />;
}
