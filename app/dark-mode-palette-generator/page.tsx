import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dark-mode-palette-generator");

export default function Page() {
    return <CatalogToolPage slug="dark-mode-palette-generator" />;
}
