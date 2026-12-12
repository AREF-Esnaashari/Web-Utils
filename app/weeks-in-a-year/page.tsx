import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("weeks-in-a-year");

export default function Page() {
    return <CatalogToolPage slug="weeks-in-a-year" />;
}
