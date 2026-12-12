import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("amount-in-words");

export default function Page() {
    return <CatalogToolPage slug="amount-in-words" />;
}
