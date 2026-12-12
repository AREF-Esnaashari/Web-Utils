import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("web-image-optimizer");

export default function Page() {
    return <CatalogToolPage slug="web-image-optimizer" />;
}
