import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-resizer-optimizer");

export default function Page() {
    return <CatalogToolPage slug="gif-resizer-optimizer" />;
}
