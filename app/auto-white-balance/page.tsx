import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("auto-white-balance");

export default function Page() {
    return <CatalogToolPage slug="auto-white-balance" />;
}
