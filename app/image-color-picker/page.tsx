import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-color-picker");

export default function Page() {
    return <CatalogToolPage slug="image-color-picker" />;
}
