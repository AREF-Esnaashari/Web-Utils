import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("readme-generator");

export default function Page() {
    return <CatalogToolPage slug="readme-generator" />;
}
