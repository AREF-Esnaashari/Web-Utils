import { JsonValidatorPage } from "@/components/tools/json-validator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-validator");

export default function Page() {
    return <JsonValidatorPage />;
}
