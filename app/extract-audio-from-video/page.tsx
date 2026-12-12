import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-audio-from-video");

export default function Page() {
    return <CatalogToolPage slug="extract-audio-from-video" />;
}
