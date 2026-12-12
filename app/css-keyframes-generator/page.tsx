import { CssKeyframesGeneratorPage } from "@/components/tools/css-keyframes-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-keyframes-generator");

export default function Page() {
    return <CssKeyframesGeneratorPage />;
}
