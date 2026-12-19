import { FetchCodeGeneratorPage } from "@/components/tools/fetch-code-generator";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("fetch-code-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FetchCodeGeneratorPage />}>
            <ToolHelp path="/fetch-code-generator" />
        </ToolPageShell>
    );
}
