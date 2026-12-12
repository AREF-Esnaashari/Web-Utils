import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("office-metadata-remover");

export default function Page() {
    return <CatalogToolPage slug="office-metadata-remover" />;
}
