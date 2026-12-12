import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("blank-character-copier");

export default function Page() {
    return <CatalogToolPage slug="blank-character-copier" />;
}
