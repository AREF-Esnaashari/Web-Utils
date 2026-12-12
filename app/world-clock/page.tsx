import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("world-clock");

export default function Page() {
    return <CatalogToolPage slug="world-clock" />;
}
