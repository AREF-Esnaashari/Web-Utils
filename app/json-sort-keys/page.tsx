import { JsonSortKeysPage } from "@/components/tools/json-sort-keys";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-sort-keys");

export default function Page() {
    return <JsonSortKeysPage />;
}
