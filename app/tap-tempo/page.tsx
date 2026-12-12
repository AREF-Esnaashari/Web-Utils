import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tap-tempo");

export default function Page() {
    return <CatalogToolPage slug="tap-tempo" />;
}
