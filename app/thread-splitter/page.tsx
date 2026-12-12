import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("thread-splitter");

export default function Page() {
    return <CatalogToolPage slug="thread-splitter" />;
}
