import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("windows-window-frame");

export default function Page() {
    return <CatalogToolPage slug="windows-window-frame" />;
}
