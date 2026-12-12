import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dominant-color-extractor");

export default function Page() {
    return <CatalogToolPage slug="dominant-color-extractor" />;
}
