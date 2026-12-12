import { JsonFlattenPage } from "@/components/tools/json-flatten";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-flatten");

export default function Page() {
    return <JsonFlattenPage />;
}
