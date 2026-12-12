import { CsvPivotTablePage } from "@/components/tools/csv-pivot-table";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-pivot-table");

export default function Page() {
    return <CsvPivotTablePage />;
}
