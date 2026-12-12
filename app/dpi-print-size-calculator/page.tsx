import { DpiPrintSizeCalculatorPage } from "@/components/tools/dpi-print-size-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dpi-print-size-calculator");

export default function Page() {
    return <DpiPrintSizeCalculatorPage />;
}
