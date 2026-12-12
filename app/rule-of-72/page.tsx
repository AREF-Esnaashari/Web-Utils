import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rule-of-72");

export default function Page() {
    return <CatalogToolPage slug="rule-of-72" />;
}
