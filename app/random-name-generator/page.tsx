import { RandomNameGeneratorPage } from "@/components/tools/random-name-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-name-generator");

export default function Page() {
    return <RandomNameGeneratorPage />;
}
