import { CsvRandomSamplePage } from "@/components/tools/csv-random-sample";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-random-sample");

export default function Page() {
    return <CsvRandomSamplePage />;
}
