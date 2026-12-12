import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-tag-editor");

export default function Page() {
    return <CatalogToolPage slug="audio-tag-editor" />;
}
