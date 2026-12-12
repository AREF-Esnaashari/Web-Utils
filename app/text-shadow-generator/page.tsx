import { TextShadowGeneratorPage } from "@/components/tools/text-shadow-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-shadow-generator");

export default function Page() {
    return <TextShadowGeneratorPage />;
}
