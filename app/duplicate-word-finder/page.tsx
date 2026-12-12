import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("duplicate-word-finder");

export default function Page() {
    return <CatalogToolPage slug="duplicate-word-finder" />;
}
