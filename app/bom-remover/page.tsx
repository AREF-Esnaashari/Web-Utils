import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bom-remover");

export default function Page() {
    return <CatalogToolPage slug="bom-remover" />;
}
