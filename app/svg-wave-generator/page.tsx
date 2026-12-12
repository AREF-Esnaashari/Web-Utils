import { SvgWaveGeneratorPage } from "@/components/tools/svg-wave-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-wave-generator");

export default function Page() {
    return <SvgWaveGeneratorPage />;
}
