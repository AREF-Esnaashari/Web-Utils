import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gamma-correction");

export default function Page() {
    return <CatalogToolPage slug="gamma-correction" />;
}
