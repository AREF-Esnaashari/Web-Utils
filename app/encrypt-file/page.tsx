import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("encrypt-file");

export default function Page() {
    return <CatalogToolPage slug="encrypt-file" />;
}
