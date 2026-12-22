import { TrimWhitespacePage } from "@/components/tools/trim-whitespace";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("trim-whitespace");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TrimWhitespacePage />}>
            <ToolHelp path="/trim-whitespace" />
        </ToolPageShell>
    );
}
