import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("password-strength-checker");

export default function Page() {
    return <CatalogToolPage slug="password-strength-checker" />;
}
