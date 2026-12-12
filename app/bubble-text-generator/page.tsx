import { BubbleTextGeneratorPage } from "@/components/tools/bubble-text-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bubble-text-generator");

export default function Page() {
    return <BubbleTextGeneratorPage />;
}
