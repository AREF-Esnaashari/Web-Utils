import { MetaTagGeneratorPage } from "@/components/tools/meta-tag-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MetaTagGeneratorPage />}>
            <ToolHelp path="/meta-tag-generator" />
        </ToolPageShell>
    );
}
