import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("email-signature-generator");

export default function Page() {
    return <CatalogToolPage slug="email-signature-generator" />;
}
