import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ogg-to-mp3");

export default function Page() {
    return <CatalogToolPage slug="ogg-to-mp3" />;
}
