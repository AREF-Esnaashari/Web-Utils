import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dice-roller");

export default function Page() {
    return <CatalogToolPage slug="dice-roller" />;
}
