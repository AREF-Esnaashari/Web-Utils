import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("drum-machine");

export default function Page() {
    return <CatalogToolPage slug="drum-machine" />;
}
