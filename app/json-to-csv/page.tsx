import { JsonToCsvPage } from "@/components/tools/json-to-csv";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-to-csv");

export default function Page() {
    return <JsonToCsvPage />;
}
