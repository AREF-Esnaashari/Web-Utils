import { ExtractEmailsPage } from "@/components/tools/extract-emails";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExtractEmailsPage />}>
            <ToolHelp path="/extract-emails" />
        </ToolPageShell>
    );
}
