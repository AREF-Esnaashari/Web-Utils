import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("typing-speed-test");

export default function Page() {
    return <CatalogToolPage slug="typing-speed-test" />;
}
