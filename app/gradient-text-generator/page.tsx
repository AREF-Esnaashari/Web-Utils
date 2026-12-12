import { GradientTextGeneratorPage } from "@/components/tools/gradient-text-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gradient-text-generator");

export default function Page() {
    return <GradientTextGeneratorPage />;
}
