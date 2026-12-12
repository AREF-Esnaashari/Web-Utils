import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reading-time-calculator");

export default function Page() {
    return <CatalogToolPage slug="reading-time-calculator" />;
}
