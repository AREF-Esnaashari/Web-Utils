import { NoiseGeneratorPage } from "@/components/tools/noise-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("noise-generator");

export default function Page() {
    return <NoiseGeneratorPage />;
}
