import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("solarize-image");

export default function Page() {
    return <CatalogToolPage slug="solarize-image" />;
}
