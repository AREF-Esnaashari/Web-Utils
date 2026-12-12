import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pst-to-cst");

export default function Page() {
    return <CatalogToolPage slug="pst-to-cst" />;
}
