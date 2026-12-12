import { RedirectRuleGeneratorPage } from "@/components/tools/redirect-rule-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("redirect-rule-generator");

export default function Page() {
    return <RedirectRuleGeneratorPage />;
}
