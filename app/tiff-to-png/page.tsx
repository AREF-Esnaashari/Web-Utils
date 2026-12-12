import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tiff-to-png");

export default function Page() {
    return <CatalogToolPage slug="tiff-to-png" />;
}
