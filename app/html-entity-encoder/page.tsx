import { HtmlEntityEncoderPage } from "@/components/tools/html-entity-encoder";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HtmlEntityEncoderPage />}>
            <ToolHelp path="/html-entity-encoder" />
        </ToolPageShell>
    );
}
