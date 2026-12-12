import { JsonStringEscapePage } from "@/components/tools/json-string-escape";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-string-escape");

export default function Page() {
    return <JsonStringEscapePage />;
}
