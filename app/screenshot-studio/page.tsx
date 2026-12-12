import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("screenshot-studio");

export default function Page() {
    return <CatalogToolPage slug="screenshot-studio" />;
}
