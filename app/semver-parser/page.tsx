import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("semver-parser");

export default function Page() {
    return <CatalogToolPage slug="semver-parser" />;
}
