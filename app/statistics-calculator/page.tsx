import { StatisticsCalculatorPage } from "@/components/tools/statistics-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("statistics-calculator");

export default function Page() {
    return <StatisticsCalculatorPage />;
}
