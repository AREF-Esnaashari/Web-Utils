import { QueryStringParserPage } from "@/components/tools/query-string-parser";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("query-string-parser");

export default function Page() {
    return <QueryStringParserPage />;
}
