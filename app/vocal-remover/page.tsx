import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vocal-remover");

export default function Page() {
    return <CatalogToolPage slug="vocal-remover" />;
}
