import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("relative-time-calculator");

export default function Page() {
    return <CatalogToolPage slug="relative-time-calculator" />;
}
