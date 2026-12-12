import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("responsive-font-calculator");

export default function Page() {
    return <CatalogToolPage slug="responsive-font-calculator" />;
}
