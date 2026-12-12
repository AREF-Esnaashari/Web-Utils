import { CsvCleanerPage } from "@/components/tools/csv-cleaner";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-cleaner");

export default function Page() {
    return <CsvCleanerPage />;
}
