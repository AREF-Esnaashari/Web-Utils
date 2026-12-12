import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-frame-extractor");

export default function Page() {
    return <CatalogToolPage slug="gif-frame-extractor" />;
}
