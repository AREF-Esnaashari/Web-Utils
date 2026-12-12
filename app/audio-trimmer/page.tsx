import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-trimmer");

export default function Page() {
    return <CatalogToolPage slug="audio-trimmer" />;
}
