import { LinearRegressionCalculatorPage } from "@/components/tools/linear-regression-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("linear-regression-calculator");

export default function Page() {
    return <LinearRegressionCalculatorPage />;
}
