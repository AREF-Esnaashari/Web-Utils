import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("binaural-beats");

export default function Page() {
    return <CatalogToolPage slug="binaural-beats" />;
}
