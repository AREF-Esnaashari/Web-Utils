import { CsvToSqlPage } from "@/components/tools/csv-to-sql";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-to-sql");

export default function Page() {
    return <CsvToSqlPage />;
}
