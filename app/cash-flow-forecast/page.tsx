import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cash-flow-forecast");

export default function Page() {
    return <CatalogToolPage slug="cash-flow-forecast" />;
}
