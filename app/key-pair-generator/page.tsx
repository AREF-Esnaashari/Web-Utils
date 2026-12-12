import { KeyPairGeneratorPage } from "@/components/tools/key-pair-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("key-pair-generator");

export default function Page() {
    return <KeyPairGeneratorPage />;
}
