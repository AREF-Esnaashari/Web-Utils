import { CalorieCalculatorPage } from "@/components/tools/calorie-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("calorie-calculator");

export default function Page() {
    return <CalorieCalculatorPage />;
}
