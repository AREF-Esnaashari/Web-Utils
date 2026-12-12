import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("timesheet-to-invoice");

export default function Page() {
    return <CatalogToolPage slug="timesheet-to-invoice" />;
}
