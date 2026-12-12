import { SecretKeyGeneratorPage } from "@/components/tools/secret-key-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("secret-key-generator");

export default function Page() {
    return <SecretKeyGeneratorPage />;
}
