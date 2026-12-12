import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("business-card-maker");

export default function Page() {
    return <CatalogToolPage slug="business-card-maker" />;
}
