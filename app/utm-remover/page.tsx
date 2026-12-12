import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("utm-remover");

export default function Page() {
    return <CatalogToolPage slug="utm-remover" />;
}
