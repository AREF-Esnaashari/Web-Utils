import { CsvDiffPage } from "@/components/tools/csv-diff";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-diff");

export default function Page() {
    return <CsvDiffPage />;
}
