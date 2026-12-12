import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("speaker-test");

export default function Page() {
    return <CatalogToolPage slug="speaker-test" />;
}
