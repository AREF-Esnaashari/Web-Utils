import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("robots-txt-generator");

export default function Page() {
    return <CatalogToolPage slug="robots-txt-generator" />;
}
