import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-to-mp3");

export default function Page() {
    return <CatalogToolPage slug="audio-to-mp3" />;
}
