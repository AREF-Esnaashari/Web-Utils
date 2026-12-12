import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("day-of-week-finder");

export default function Page() {
    return <CatalogToolPage slug="day-of-week-finder" />;
}
