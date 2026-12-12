import { HtmlTableToCsvPage } from "@/components/tools/html-table-to-csv";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-table-to-csv");

export default function Page() {
    return <HtmlTableToCsvPage />;
}
