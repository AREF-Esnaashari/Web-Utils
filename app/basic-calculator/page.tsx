import { BasicCalculatorPage } from "@/components/tools/basic-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("basic-calculator");

export default function Page() {
    return <BasicCalculatorPage />;
}
