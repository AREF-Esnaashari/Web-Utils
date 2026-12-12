import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("glassmorphism-generator");

export default function Page() {
    return <CatalogToolPage slug="glassmorphism-generator" />;
}
