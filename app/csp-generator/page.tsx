import { CspGeneratorPage } from "@/components/tools/csp-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("csp-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CspGeneratorPage />}>
            <ToolHelp path="/csp-generator" />
        </ToolPageShell>
    );
}
