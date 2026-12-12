import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("folder-size-analyzer");

export default function Page() {
    return <CatalogToolPage slug="folder-size-analyzer" />;
}
