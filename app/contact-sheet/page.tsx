import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("contact-sheet");

export default function Page() {
    return <CatalogToolPage slug="contact-sheet" />;
}
