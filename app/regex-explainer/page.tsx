import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-explainer");

export default function Page() {
    return <CatalogToolPage slug="regex-explainer" />;
}
