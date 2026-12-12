import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-looper");

export default function Page() {
    return <CatalogToolPage slug="video-looper" />;
}
