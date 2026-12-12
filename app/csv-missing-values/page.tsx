import { CsvMissingValuesPage } from "@/components/tools/csv-missing-values";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-missing-values");

export default function Page() {
    return <CsvMissingValuesPage />;
}
