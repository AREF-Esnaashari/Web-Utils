import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webm-to-mp4");

export default function Page() {
    return <CatalogToolPage slug="webm-to-mp4" />;
}
