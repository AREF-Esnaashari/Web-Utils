import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hex-viewer");

export default function Page() {
    return <CatalogToolPage slug="hex-viewer" />;
}
