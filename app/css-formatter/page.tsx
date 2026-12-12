import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-formatter");

export default function Page() {
    return <CatalogToolPage slug="css-formatter" />;
}
