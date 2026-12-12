import { LoanCalculatorPage } from "@/components/tools/loan-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("loan-calculator");

export default function Page() {
    return <LoanCalculatorPage />;
}
