import { CsvJsonConverterPage } from "@/components/tools/csv-json-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-json-converter");

export default function Page() {
    return <CsvJsonConverterPage />;
}
