import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("est-time-now");

export default function Page() {
    return <CatalogToolPage slug="est-time-now" />;
}
