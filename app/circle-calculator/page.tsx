import { CircleCalculatorPage } from "@/components/tools/circle-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("circle-calculator");

export default function Page() {
    return <CircleCalculatorPage />;
}
