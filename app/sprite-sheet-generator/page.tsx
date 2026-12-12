import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sprite-sheet-generator");

export default function Page() {
    return <CatalogToolPage slug="sprite-sheet-generator" />;
}
