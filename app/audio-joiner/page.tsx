import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-joiner");

export default function Page() {
    return <CatalogToolPage slug="audio-joiner" />;
}
