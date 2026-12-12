import { TsvToCsvPage } from "@/components/tools/tsv-to-csv";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tsv-to-csv");

export default function Page() {
    return <TsvToCsvPage />;
}
