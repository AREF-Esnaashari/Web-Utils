import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("invert-colors");

export default function Page() {
    return <CatalogToolPage slug="invert-colors" />;
}
