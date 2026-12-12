import { CssNoiseGeneratorPage } from "@/components/tools/css-noise-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-noise-generator");

export default function Page() {
    return <CssNoiseGeneratorPage />;
}
