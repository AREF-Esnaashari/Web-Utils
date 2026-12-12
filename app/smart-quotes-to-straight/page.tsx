import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("smart-quotes-to-straight");

export default function Page() {
    return <CatalogToolPage slug="smart-quotes-to-straight" />;
}
