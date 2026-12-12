import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("quadratic-equation-solver");

export default function Page() {
    return <CatalogToolPage slug="quadratic-equation-solver" />;
}
