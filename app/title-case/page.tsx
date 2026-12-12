import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("title-case");

export default function Page() {
    return <CatalogToolPage slug="title-case" />;
}
