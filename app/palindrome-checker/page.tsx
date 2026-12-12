import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("palindrome-checker");

export default function Page() {
    return <CatalogToolPage slug="palindrome-checker" />;
}
