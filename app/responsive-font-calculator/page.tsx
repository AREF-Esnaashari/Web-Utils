import { ResponsiveFontCalculatorPage } from "@/components/tools/responsive-font-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("responsive-font-calculator");

export default function Page() {
    return <ResponsiveFontCalculatorPage />;
}
