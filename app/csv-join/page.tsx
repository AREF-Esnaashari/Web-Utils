import { CsvJoinPage } from "@/components/tools/csv-join";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-join");

export default function Page() {
    return <CsvJoinPage />;
}
