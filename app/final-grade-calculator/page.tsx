import { FinalGradeCalculatorPage } from "@/components/tools/final-grade-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("final-grade-calculator");

export default function Page() {
    return <FinalGradeCalculatorPage />;
}
