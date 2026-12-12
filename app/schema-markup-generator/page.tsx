import { SchemaMarkupGeneratorPage } from "@/components/tools/schema-markup-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("schema-markup-generator");

export default function Page() {
    return <SchemaMarkupGeneratorPage />;
}
