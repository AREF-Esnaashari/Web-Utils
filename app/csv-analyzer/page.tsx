import { CsvAnalyzerPage } from "@/components/tools/csv-analyzer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-analyzer");

export default function Page() {
    return <CsvAnalyzerPage />;
}
