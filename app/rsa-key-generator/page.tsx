import { RsaKeyGeneratorPage } from "@/components/tools/rsa-key-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rsa-key-generator");

export default function Page() {
    return <RsaKeyGeneratorPage />;
}
