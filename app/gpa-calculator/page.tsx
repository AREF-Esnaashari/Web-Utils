import { GpaCalculatorPage } from "@/components/tools/gpa-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gpa-calculator");

export default function Page() {
    return <GpaCalculatorPage />;
}
