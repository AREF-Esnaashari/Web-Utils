import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ics-calendar-tool");

export default function Page() {
    return <CatalogToolPage slug="ics-calendar-tool" />;
}
