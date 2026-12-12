import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("m4a-to-mp3");

export default function Page() {
    return <CatalogToolPage slug="m4a-to-mp3" />;
}
