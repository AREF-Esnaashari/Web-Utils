import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reverse-text");

export default function Page() {
    return <CatalogToolPage slug="reverse-text" />;
}
