import { TotpGeneratorPage } from "@/components/tools/totp-generator";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("totp-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TotpGeneratorPage />}>
            <ToolHelp path="/totp-generator" />
        </ToolPageShell>
    );
}
