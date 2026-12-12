import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("axios-code-generator");

export default function Page() {
    return <CatalogToolPage slug="axios-code-generator" />;
}
