import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("lut-color-grading");

export default function Page() {
    return <CatalogToolPage slug="lut-color-grading" />;
}
