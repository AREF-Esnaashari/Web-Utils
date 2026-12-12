import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-size-analyzer");

export default function Page() {
    return <CatalogToolPage slug="pdf-size-analyzer" />;
}
