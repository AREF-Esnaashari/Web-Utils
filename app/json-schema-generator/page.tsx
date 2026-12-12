import { JsonSchemaGeneratorPage } from "@/components/tools/json-schema-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-schema-generator");

export default function Page() {
    return <JsonSchemaGeneratorPage />;
}
