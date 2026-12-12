import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("countdown-timer");

export default function Page() {
    return <CatalogToolPage slug="countdown-timer" />;
}
