import { CsvSortFilterPage } from "@/components/tools/csv-sort-filter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-sort-filter");

export default function Page() {
    return <CsvSortFilterPage />;
}
