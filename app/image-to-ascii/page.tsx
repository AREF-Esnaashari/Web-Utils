import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-to-ascii");

export default function Page() {
    return <CatalogToolPage slug="image-to-ascii" />;
}
