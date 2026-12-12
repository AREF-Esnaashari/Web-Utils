import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("frequency-counter");

export default function Page() {
    return <CatalogToolPage slug="frequency-counter" />;
}
