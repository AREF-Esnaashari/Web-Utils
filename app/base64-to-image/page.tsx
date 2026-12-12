import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("base64-to-image");

export default function Page() {
    return <CatalogToolPage slug="base64-to-image" />;
}
