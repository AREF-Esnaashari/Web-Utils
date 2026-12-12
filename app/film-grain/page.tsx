import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("film-grain");

export default function Page() {
    return <CatalogToolPage slug="film-grain" />;
}
