import { MarkupCalculatorPage } from "@/components/tools/markup-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markup-calculator");

export default function Page() {
    return <MarkupCalculatorPage />;
}
