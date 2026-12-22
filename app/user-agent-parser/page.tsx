import { UserAgentParserPage } from "@/components/tools/user-agent-parser";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("user-agent-parser");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UserAgentParserPage />}>
            <ToolHelp path="/user-agent-parser" />
        </ToolPageShell>
    );
}
