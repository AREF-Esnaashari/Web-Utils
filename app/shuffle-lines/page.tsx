import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("shuffle-lines");

export default function Page() {
    return <CatalogToolPage slug="shuffle-lines" />;
}
