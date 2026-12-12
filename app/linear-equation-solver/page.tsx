import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("linear-equation-solver");

export default function Page() {
    return <CatalogToolPage slug="linear-equation-solver" />;
}
