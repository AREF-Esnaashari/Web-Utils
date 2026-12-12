import { NoiseTextureGeneratorPage } from "@/components/tools/noise-texture-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("noise-texture-generator");

export default function Page() {
    return <NoiseTextureGeneratorPage />;
}
