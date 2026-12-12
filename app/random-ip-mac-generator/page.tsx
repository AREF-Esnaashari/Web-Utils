import { RandomIpMacGeneratorPage } from "@/components/tools/random-ip-mac-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-ip-mac-generator");

export default function Page() {
    return <RandomIpMacGeneratorPage />;
}
