import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("placeholder-image-generator");

export default function Page() {
    return <CatalogToolPage slug="placeholder-image-generator" />;
}
