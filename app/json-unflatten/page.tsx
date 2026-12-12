import { JsonUnflattenPage } from "@/components/tools/json-unflatten";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-unflatten");

export default function Page() {
    return <JsonUnflattenPage />;
}
