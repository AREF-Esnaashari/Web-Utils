import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("business-model-canvas");

export default function Page() {
    return <CatalogToolPage slug="business-model-canvas" />;
}
