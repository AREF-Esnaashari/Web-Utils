import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sentence-counter");

export default function Page() {
    return <CatalogToolPage slug="sentence-counter" />;
}
