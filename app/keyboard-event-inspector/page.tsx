import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("keyboard-event-inspector");

export default function Page() {
    return <CatalogToolPage slug="keyboard-event-inspector" />;
}
