import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-octal");

export default function Page() {
    return <CatalogToolPage slug="text-to-octal" />;
}
