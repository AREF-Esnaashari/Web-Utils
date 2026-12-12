import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dpi-print-size-calculator");

export default function Page() {
    return <CatalogToolPage slug="dpi-print-size-calculator" />;
}
