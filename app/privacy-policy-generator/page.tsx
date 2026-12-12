import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("privacy-policy-generator");

export default function Page() {
    return <CatalogToolPage slug="privacy-policy-generator" />;
}
