import { CsvToTsvPage } from "@/components/tools/csv-to-tsv";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-to-tsv");

export default function Page() {
    return <CsvToTsvPage />;
}
