import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resistor-color-code");

export default function Page() {
    return <CatalogToolPage slug="resistor-color-code" />;
}
