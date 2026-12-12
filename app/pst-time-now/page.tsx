import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pst-time-now");

export default function Page() {
    return <CatalogToolPage slug="pst-time-now" />;
}
