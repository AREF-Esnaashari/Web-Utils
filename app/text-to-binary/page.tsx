import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-binary");

export default function Page() {
    return <CatalogToolPage slug="text-to-binary" />;
}
