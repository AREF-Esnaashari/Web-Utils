import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("redirect-rule-generator");

export default function Page() {
    return <CatalogToolPage slug="redirect-rule-generator" />;
}
