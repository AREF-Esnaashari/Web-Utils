import { CssPatternGeneratorPage } from "@/components/tools/css-pattern-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-pattern-generator");

export default function Page() {
    return <CssPatternGeneratorPage />;
}
