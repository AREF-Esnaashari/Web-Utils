import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mail-merge");

export default function Page() {
    return <CatalogToolPage slug="mail-merge" />;
}
