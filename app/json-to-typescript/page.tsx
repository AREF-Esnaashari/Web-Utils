import { JsonToTypescriptPage } from "@/components/tools/json-to-typescript";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-to-typescript");

export default function Page() {
    return <JsonToTypescriptPage />;
}
