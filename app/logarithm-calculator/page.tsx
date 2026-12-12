import { LogarithmCalculatorPage } from "@/components/tools/logarithm-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("logarithm-calculator");

export default function Page() {
    return <LogarithmCalculatorPage />;
}
