import { FancyToPlainTextPage } from "@/components/tools/fancy-to-plain-text";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FancyToPlainTextPage />}>
            <ToolHelp path="/fancy-to-plain-text" />
        </ToolPageShell>
    );
}
