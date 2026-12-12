import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pinterest-pin-image");

export default function Page() {
    return <CatalogToolPage slug="pinterest-pin-image" />;
}
