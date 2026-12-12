import { SqlFormatterPage } from "@/components/tools/sql-formatter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sql-formatter");

export default function Page() {
    return <SqlFormatterPage />;
}
