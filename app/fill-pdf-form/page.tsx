import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("fill-pdf-form");

export default function Page() {
    return <CatalogToolPage slug="fill-pdf-form" />;
}
