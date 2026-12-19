import { HttpStatusCodesPage } from "@/components/tools/http-status-codes";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HttpStatusCodesPage />}>
            <ToolHelp path="/http-status-codes" />
        </ToolPageShell>
    );
}
