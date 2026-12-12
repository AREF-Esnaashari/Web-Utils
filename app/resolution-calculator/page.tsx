import { ResolutionCalculatorPage } from "@/components/tools/resolution-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resolution-calculator");

export default function Page() {
    return <ResolutionCalculatorPage />;
}
