import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("http-status-codes");

export default function Page() {
    return <CatalogToolPage slug="http-status-codes" />;
}
