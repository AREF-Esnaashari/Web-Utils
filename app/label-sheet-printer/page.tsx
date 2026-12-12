import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("label-sheet-printer");

export default function Page() {
    return <CatalogToolPage slug="label-sheet-printer" />;
}
