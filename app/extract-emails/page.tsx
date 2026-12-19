import { ExtractEmailsPage } from "@/components/tools/extract-emails";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExtractEmailsPage />}>
            <ToolHelp path="/extract-emails" />
        </ToolPageShell>
    );
}
