import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pixel-art-editor");

export default function Page() {
    return <CatalogToolPage slug="pixel-art-editor" />;
}
