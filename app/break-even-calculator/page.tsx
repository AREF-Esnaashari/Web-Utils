import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("break-even-calculator");

export default function Page() {
    return <CatalogToolPage slug="break-even-calculator" />;
}
