import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("purchase-order-generator");

export default function Page() {
    return <CatalogToolPage slug="purchase-order-generator" />;
}
