import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("packing-slip-generator");

export default function Page() {
    return <CatalogToolPage slug="packing-slip-generator" />;
}
