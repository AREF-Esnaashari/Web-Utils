import { HtmlEntityEncoderPage } from "@/components/tools/html-entity-encoder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HtmlEntityEncoderPage />}>
            <ToolHelp path="/html-entity-encoder" />
        </ToolPageShell>
    );
}
