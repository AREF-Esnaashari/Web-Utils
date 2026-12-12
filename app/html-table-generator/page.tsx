import { HtmlTableGeneratorPage } from "@/components/tools/html-table-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-table-generator");

export default function Page() {
    return <HtmlTableGeneratorPage />;
}
