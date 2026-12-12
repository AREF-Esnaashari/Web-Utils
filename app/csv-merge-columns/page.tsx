import { CsvMergeColumnsPage } from "@/components/tools/csv-merge-columns";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-merge-columns");

export default function Page() {
    return <CsvMergeColumnsPage />;
}
