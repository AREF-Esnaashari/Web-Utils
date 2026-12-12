import { DashedBorderGeneratorPage } from "@/components/tools/dashed-border-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dashed-border-generator");

export default function Page() {
    return <DashedBorderGeneratorPage />;
}
