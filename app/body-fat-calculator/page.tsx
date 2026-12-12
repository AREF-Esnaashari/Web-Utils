import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("body-fat-calculator");

export default function Page() {
    return <CatalogToolPage slug="body-fat-calculator" />;
}
