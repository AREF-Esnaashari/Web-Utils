import { CssGradientGeneratorPage } from "@/components/tools/css-gradient-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-gradient-generator");

export default function Page() {
    return <CssGradientGeneratorPage />;
}
