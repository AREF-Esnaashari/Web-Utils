import { CsvTransposePage } from "@/components/tools/csv-transpose";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-transpose");

export default function Page() {
    return <CsvTransposePage />;
}
