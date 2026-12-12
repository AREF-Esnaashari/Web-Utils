import { NdaGeneratorPage } from "@/components/tools/nda-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("nda-generator");

export default function Page() {
    return <NdaGeneratorPage />;
}
