import { CsvDuplicateRowsPage } from "@/components/tools/csv-duplicate-rows";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-duplicate-rows");

export default function Page() {
    return <CsvDuplicateRowsPage />;
}
