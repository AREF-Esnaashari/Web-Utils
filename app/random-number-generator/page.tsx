import { RandomNumberGeneratorPage } from "@/components/tools/random-number-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-number-generator");

export default function Page() {
    return <RandomNumberGeneratorPage />;
}
