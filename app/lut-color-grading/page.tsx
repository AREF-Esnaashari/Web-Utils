import { LutColorGradingPage } from "@/components/tools/lut-color-grading";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("lut-color-grading");

export default function Page() {
    return <LutColorGradingPage />;
}
