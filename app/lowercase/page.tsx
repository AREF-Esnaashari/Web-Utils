import { LowercasePage } from "@/components/tools/lowercase";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("lowercase");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LowercasePage />}>
            <ToolHelp path="/lowercase" />
        </ToolPageShell>
    );
}
