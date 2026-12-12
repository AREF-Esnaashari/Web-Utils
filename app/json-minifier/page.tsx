import { JsonMinifierPage } from "@/components/tools/json-minifier";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-minifier");

export default function Page() {
    return <JsonMinifierPage />;
}
