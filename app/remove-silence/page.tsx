import { RemoveSilencePage } from "@/components/tools/remove-silence";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-silence");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RemoveSilencePage />}>
            <ToolHelp path="/remove-silence" />
        </ToolPageShell>
    );
}
