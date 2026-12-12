import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("folder-overview");

export default function Page() {
    return <CatalogToolPage slug="folder-overview" />;
}
