import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-silence");

export default function Page() {
    return <CatalogToolPage slug="remove-silence" />;
}
