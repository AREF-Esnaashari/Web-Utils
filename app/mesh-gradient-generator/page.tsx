import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mesh-gradient-generator");

export default function Page() {
    return <CatalogToolPage slug="mesh-gradient-generator" />;
}
