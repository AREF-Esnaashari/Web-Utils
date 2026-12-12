import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("plist-viewer");

export default function Page() {
    return <CatalogToolPage slug="plist-viewer" />;
}
