import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("colorize-image");

export default function Page() {
    return <CatalogToolPage slug="colorize-image" />;
}
