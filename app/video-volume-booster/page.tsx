import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-volume-booster");

export default function Page() {
    return <CatalogToolPage slug="video-volume-booster" />;
}
