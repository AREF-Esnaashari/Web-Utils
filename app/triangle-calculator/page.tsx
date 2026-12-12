import { TriangleCalculatorPage } from "@/components/tools/triangle-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("triangle-calculator");

export default function Page() {
    return <TriangleCalculatorPage />;
}
