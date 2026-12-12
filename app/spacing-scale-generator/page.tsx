import { SpacingScaleGeneratorPage } from "@/components/tools/spacing-scale-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("spacing-scale-generator");

export default function Page() {
    return <SpacingScaleGeneratorPage />;
}
