import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("crypto-recipe-workbench");

export default function Page() {
    return <CatalogToolPage slug="crypto-recipe-workbench" />;
}
