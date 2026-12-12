import { RandomStringGeneratorPage } from "@/components/tools/random-string-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-string-generator");

export default function Page() {
    return <RandomStringGeneratorPage />;
}
