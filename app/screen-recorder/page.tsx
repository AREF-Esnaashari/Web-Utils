import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("screen-recorder");

export default function Page() {
    return <CatalogToolPage slug="screen-recorder" />;
}
