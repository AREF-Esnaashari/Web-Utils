import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("github-url-parser");

export default function Page() {
    return <CatalogToolPage slug="github-url-parser" />;
}
