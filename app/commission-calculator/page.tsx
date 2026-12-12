import { CommissionCalculatorPage } from "@/components/tools/commission-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("commission-calculator");

export default function Page() {
    return <CommissionCalculatorPage />;
}
