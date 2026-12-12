import { ToneGeneratorPage } from "@/components/tools/tone-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tone-generator");

export default function Page() {
    return <ToneGeneratorPage />;
}
