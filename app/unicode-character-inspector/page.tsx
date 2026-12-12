import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unicode-character-inspector");

export default function Page() {
    return <CatalogToolPage slug="unicode-character-inspector" />;
}
