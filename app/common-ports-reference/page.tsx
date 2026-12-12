import { CommonPortsReferencePage } from "@/components/tools/common-ports-reference";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("common-ports-reference");

export default function Page() {
    return <CommonPortsReferencePage />;
}
