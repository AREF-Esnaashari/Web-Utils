import { DotCasePage } from "@/components/tools/dot-case";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dot-case");

export default function Page() {
    return <DotCasePage />;
}
