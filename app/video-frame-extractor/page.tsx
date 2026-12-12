import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-frame-extractor");

export default function Page() {
    return <CatalogToolPage slug="video-frame-extractor" />;
}
