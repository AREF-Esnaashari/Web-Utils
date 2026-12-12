import { MatrixCalculatorPage } from "@/components/tools/matrix-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("matrix-calculator");

export default function Page() {
    return <MatrixCalculatorPage />;
}
