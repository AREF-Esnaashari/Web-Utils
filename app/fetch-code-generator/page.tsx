import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("fetch-code-generator");

export default function Page() {
    return <CatalogToolPage slug="fetch-code-generator" />;
}
