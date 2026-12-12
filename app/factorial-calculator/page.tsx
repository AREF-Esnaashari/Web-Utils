import { FactorialCalculatorPage } from "@/components/tools/factorial-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("factorial-calculator");

export default function Page() {
    return <FactorialCalculatorPage />;
}
