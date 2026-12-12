import { CsvFormatterPage } from "@/components/tools/csv-formatter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-formatter");

export default function Page() {
    return <CsvFormatterPage />;
}
