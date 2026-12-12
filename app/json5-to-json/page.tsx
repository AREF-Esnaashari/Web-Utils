import { Json5ToJsonPage } from "@/components/tools/json5-to-json";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json5-to-json");

export default function Page() {
    return <Json5ToJsonPage />;
}
