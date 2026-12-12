import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pe-elf-inspector");

export default function Page() {
    return <CatalogToolPage slug="pe-elf-inspector" />;
}
