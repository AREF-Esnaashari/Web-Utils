import { CsvSplitColumnPage } from "@/components/tools/csv-split-column";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-split-column");

export default function Page() {
    return <CsvSplitColumnPage />;
}
