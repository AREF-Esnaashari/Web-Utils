import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bpm-detector");

export default function Page() {
    return <CatalogToolPage slug="bpm-detector" />;
}
