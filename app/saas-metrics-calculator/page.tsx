import { SaasMetricsCalculatorPage } from "@/components/tools/saas-metrics-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("saas-metrics-calculator");

export default function Page() {
    return <SaasMetricsCalculatorPage />;
}
