import { FaviconGeneratorPage } from "@/components/tools/favicon-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("favicon-generator");

export default function Page() {
    return <FaviconGeneratorPage />;
}
