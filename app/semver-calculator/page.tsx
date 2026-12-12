import { SemverCalculatorPage } from "@/components/tools/semver-calculator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("semver-calculator");

export default function Page() {
    return <SemverCalculatorPage />;
}
