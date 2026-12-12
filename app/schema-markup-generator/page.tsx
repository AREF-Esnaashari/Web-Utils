import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("schema-markup-generator");

export default function Page() {
    return <CatalogToolPage slug="schema-markup-generator" />;
}
