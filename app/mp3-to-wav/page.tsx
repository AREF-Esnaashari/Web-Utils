import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mp3-to-wav");

export default function Page() {
    return <CatalogToolPage slug="mp3-to-wav" />;
}
