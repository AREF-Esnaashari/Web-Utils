import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("browser-mockup");

export default function Page() {
    return <CatalogToolPage slug="browser-mockup" />;
}
