import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-to-opus");

export default function Page() {
    return <CatalogToolPage slug="audio-to-opus" />;
}
