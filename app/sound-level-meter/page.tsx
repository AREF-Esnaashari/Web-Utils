import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sound-level-meter");

export default function Page() {
    return <CatalogToolPage slug="sound-level-meter" />;
}
