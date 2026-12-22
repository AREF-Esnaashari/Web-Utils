import { PrivacyPolicyGeneratorPage } from "@/components/tools/privacy-policy-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("privacy-policy-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PrivacyPolicyGeneratorPage />}>
            <ToolHelp path="/privacy-policy-generator" />
        </ToolPageShell>
    );
}
