import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("flexbox-playground");

export default function Page() {
    return <CatalogToolPage slug="flexbox-playground" />;
}
