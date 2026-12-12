import { TypeScaleGeneratorPage } from "@/components/tools/type-scale-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("type-scale-generator");

export default function Page() {
    return <TypeScaleGeneratorPage />;
}
