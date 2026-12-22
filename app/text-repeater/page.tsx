import { TextRepeaterPage } from "@/components/tools/text-repeater";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-repeater");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextRepeaterPage />}>
            <ToolHelp path="/text-repeater" />
        </ToolPageShell>
    );
}
