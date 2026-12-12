import { CsvValidatorPage } from "@/components/tools/csv-validator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csv-validator");

export default function Page() {
    return <CsvValidatorPage />;
}
