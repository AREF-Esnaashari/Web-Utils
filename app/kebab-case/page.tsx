import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("kebab-case");

export default function Page() {
    return <CatalogToolPage slug="kebab-case" />;
}
