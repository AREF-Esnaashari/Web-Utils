import { JsonDiffPage } from "@/components/tools/json-diff";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-diff");

export default function Page() {
    return <JsonDiffPage />;
}
