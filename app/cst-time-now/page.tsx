import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cst-time-now");

export default function Page() {
    return <CatalogToolPage slug="cst-time-now" />;
}
