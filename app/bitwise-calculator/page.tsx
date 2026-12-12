import { BitwiseCalculatorPage } from "@/components/tools/bitwise-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bitwise-calculator");

export default function Page() {
    return <BitwiseCalculatorPage />;
}
