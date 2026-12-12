import { SqlMinifierPage } from "@/components/tools/sql-minifier";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sql-minifier");

export default function Page() {
    return <SqlMinifierPage />;
}
