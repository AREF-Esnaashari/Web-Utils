import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("virtual-piano");

export default function Page() {
    return <CatalogToolPage slug="virtual-piano" />;
}
