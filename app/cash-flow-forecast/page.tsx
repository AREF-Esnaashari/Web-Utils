import { CashFlowForecastPage } from "@/components/tools/cash-flow-forecast";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cash-flow-forecast");

export default function Page() {
    return <CashFlowForecastPage />;
}
