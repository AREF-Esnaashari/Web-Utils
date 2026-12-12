import { CssSpecificityCalculatorPage } from "@/components/tools/css-specificity-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-specificity-calculator");

export default function Page() {
    return <CssSpecificityCalculatorPage />;
}
