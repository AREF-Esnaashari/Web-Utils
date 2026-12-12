import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ip-range-to-cidr");

export default function Page() {
    return <CatalogToolPage slug="ip-range-to-cidr" />;
}
