import { CsvToPdfPage } from "@/components/tools/csv-to-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-to-pdf");

export default function Page() {
    return <CsvToPdfPage />;
}
