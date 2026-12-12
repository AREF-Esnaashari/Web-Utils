import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("clip-path-maker");

export default function Page() {
    return <CatalogToolPage slug="clip-path-maker" />;
}
