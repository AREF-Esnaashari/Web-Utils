import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("chroma-key-remover");

export default function Page() {
    return <CatalogToolPage slug="chroma-key-remover" />;
}
