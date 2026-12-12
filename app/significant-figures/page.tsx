import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("significant-figures");

export default function Page() {
    return <CatalogToolPage slug="significant-figures" />;
}
