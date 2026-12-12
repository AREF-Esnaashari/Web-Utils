import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("emboss-effect");

export default function Page() {
    return <CatalogToolPage slug="emboss-effect" />;
}
