import { MockCsvGeneratorPage } from "@/components/tools/mock-csv-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mock-csv-generator");

export default function Page() {
    return <MockCsvGeneratorPage />;
}
