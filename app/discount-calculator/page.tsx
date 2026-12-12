import { DiscountCalculatorPage } from "@/components/tools/discount-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("discount-calculator");

export default function Page() {
    return <DiscountCalculatorPage />;
}
