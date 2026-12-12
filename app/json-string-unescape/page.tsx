import { JsonStringUnescapePage } from "@/components/tools/json-string-unescape";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-string-unescape");

export default function Page() {
    return <JsonStringUnescapePage />;
}
