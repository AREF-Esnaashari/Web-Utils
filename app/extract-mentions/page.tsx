import { ExtractMentionsPage } from "@/components/tools/extract-mentions";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-mentions");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExtractMentionsPage />}>
            <ToolHelp path="/extract-mentions" />
        </ToolPageShell>
    );
}
