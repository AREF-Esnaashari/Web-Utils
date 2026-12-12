import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-tempo-changer");

export default function Page() {
    return <CatalogToolPage slug="audio-tempo-changer" />;
}
