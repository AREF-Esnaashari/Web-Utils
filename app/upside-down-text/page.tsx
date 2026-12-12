import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("upside-down-text");

export default function Page() {
    return <CatalogToolPage slug="upside-down-text" />;
}
