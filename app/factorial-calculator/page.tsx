import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("factorial-calculator");

export default function Page() {
    return <CatalogToolPage slug="factorial-calculator" />;
}
