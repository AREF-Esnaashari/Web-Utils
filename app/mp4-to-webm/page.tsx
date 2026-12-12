import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mp4-to-webm");

export default function Page() {
    return <CatalogToolPage slug="mp4-to-webm" />;
}
