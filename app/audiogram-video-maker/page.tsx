import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audiogram-video-maker");

export default function Page() {
    return <CatalogToolPage slug="audiogram-video-maker" />;
}
