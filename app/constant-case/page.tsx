import { ConstantCasePage } from "@/components/tools/constant-case";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("constant-case");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ConstantCasePage />}>
            <ToolHelp path="/constant-case" />
        </ToolPageShell>
    );
}
