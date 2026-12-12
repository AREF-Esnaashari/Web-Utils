import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("diff-checker");

export default function Page() {
    return <CatalogToolPage slug="diff-checker" />;
}
