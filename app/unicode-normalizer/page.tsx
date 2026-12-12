import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unicode-normalizer");

export default function Page() {
    return <CatalogToolPage slug="unicode-normalizer" />;
}
