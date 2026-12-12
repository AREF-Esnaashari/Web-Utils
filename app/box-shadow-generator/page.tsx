import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("box-shadow-generator");

export default function Page() {
    return <CatalogToolPage slug="box-shadow-generator" />;
}
