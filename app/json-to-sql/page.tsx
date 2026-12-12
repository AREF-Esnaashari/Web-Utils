import { JsonToSqlPage } from "@/components/tools/json-to-sql";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-to-sql");

export default function Page() {
    return <JsonToSqlPage />;
}
