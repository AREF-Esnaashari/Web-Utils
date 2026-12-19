import { HashtagFormatterPage } from "@/components/tools/hashtag-formatter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HashtagFormatterPage />}>
            <ToolHelp path="/hashtag-formatter" />
        </ToolPageShell>
    );
}
