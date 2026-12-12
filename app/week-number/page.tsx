import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("week-number");

export default function Page() {
    return <CatalogToolPage slug="week-number" />;
}
