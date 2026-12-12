import { CamelCasePage } from "@/components/tools/camel-case";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("camel-case");

export default function Page() {
    return <CamelCasePage />;
}
