import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("quote-card-maker");

export default function Page() {
    return <CatalogToolPage slug="quote-card-maker" />;
}
