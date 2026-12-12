import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("conventional-commit-builder");

export default function Page() {
    return <CatalogToolPage slug="conventional-commit-builder" />;
}
