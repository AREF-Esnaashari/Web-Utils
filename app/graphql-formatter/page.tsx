import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("graphql-formatter");

export default function Page() {
    return <CatalogToolPage slug="graphql-formatter" />;
}
