import { RandomHexGeneratorPage } from "@/components/tools/random-hex-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-hex-generator");

export default function Page() {
    return <RandomHexGeneratorPage />;
}
