import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("todays-date");

export default function Page() {
    return <CatalogToolPage slug="todays-date" />;
}
