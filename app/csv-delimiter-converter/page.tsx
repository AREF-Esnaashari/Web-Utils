import { CsvDelimiterConverterPage } from "@/components/tools/csv-delimiter-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-delimiter-converter");

export default function Page() {
    return <CsvDelimiterConverterPage />;
}
