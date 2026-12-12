import { SipCalculatorPage } from "@/components/tools/sip-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sip-calculator");

export default function Page() {
    return <SipCalculatorPage />;
}
