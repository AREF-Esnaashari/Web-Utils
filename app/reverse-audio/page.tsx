import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reverse-audio");

export default function Page() {
    return <CatalogToolPage slug="reverse-audio" />;
}
