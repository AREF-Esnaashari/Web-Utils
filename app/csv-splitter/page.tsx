import { CsvSplitterPage } from "@/components/tools/csv-splitter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-splitter");

export default function Page() {
    return <CsvSplitterPage />;
}
