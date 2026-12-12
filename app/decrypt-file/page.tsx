import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("decrypt-file");

export default function Page() {
    return <CatalogToolPage slug="decrypt-file" />;
}
