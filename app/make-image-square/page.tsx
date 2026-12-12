import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("make-image-square");

export default function Page() {
    return <CatalogToolPage slug="make-image-square" />;
}
