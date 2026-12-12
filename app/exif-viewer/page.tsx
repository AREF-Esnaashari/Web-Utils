import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("exif-viewer");

export default function Page() {
    return <CatalogToolPage slug="exif-viewer" />;
}
