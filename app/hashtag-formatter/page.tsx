import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hashtag-formatter");

export default function Page() {
    return <CatalogToolPage slug="hashtag-formatter" />;
}
