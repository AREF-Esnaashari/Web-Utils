import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("whitespace-visualizer");

export default function Page() {
    return <CatalogToolPage slug="whitespace-visualizer" />;
}
