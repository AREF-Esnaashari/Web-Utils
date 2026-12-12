import { PrivacyPolicyGeneratorPage } from "@/components/tools/privacy-policy-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("privacy-policy-generator");

export default function Page() {
    return <PrivacyPolicyGeneratorPage />;
}
