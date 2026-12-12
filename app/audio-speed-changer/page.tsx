import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-speed-changer");

export default function Page() {
    return <CatalogToolPage slug="audio-speed-changer" />;
}
