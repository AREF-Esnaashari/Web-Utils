import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-speed-changer");

export default function Page() {
    return <CatalogToolPage slug="video-speed-changer" />;
}
