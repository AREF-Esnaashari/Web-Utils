import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("est-to-utc");

export default function Page() {
    return <CatalogToolPage slug="est-to-utc" />;
}
