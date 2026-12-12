import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("subtitle-sync-shifter");

export default function Page() {
    return <CatalogToolPage slug="subtitle-sync-shifter" />;
}
