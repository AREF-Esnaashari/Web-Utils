import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("semver-calculator");

export default function Page() {
    return <CatalogToolPage slug="semver-calculator" />;
}
