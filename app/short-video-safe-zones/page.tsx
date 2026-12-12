import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("short-video-safe-zones");

export default function Page() {
    return <CatalogToolPage slug="short-video-safe-zones" />;
}
