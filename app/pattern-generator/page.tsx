import { PatternGeneratorPage } from "@/components/tools/pattern-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pattern-generator");

export default function Page() {
    return <PatternGeneratorPage />;
}
