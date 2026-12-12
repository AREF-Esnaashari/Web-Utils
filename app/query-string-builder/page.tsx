import { QueryStringBuilderPage } from "@/components/tools/query-string-builder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("query-string-builder");

export default function Page() {
    return <QueryStringBuilderPage />;
}
