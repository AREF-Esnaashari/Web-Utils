import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("savings-goal-calculator");

export default function Page() {
    return <CatalogToolPage slug="savings-goal-calculator" />;
}
