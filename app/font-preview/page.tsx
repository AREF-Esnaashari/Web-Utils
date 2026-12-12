import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("font-preview");

export default function Page() {
    return <CatalogToolPage slug="font-preview" />;
}
