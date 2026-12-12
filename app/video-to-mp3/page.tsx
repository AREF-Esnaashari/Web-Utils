import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-to-mp3");

export default function Page() {
    return <CatalogToolPage slug="video-to-mp3" />;
}
