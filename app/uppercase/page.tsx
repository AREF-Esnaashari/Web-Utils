import { UppercasePage } from "@/components/tools/uppercase";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("uppercase");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UppercasePage />}>
            <ToolHelp path="/uppercase" />
        </ToolPageShell>
    );
}
