import { SqlInsertGeneratorPage } from "@/components/tools/sql-insert-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sql-insert-generator");

export default function Page() {
    return <SqlInsertGeneratorPage />;
}
