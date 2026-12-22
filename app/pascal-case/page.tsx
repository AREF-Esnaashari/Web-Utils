import { PascalCasePage } from "@/components/tools/pascal-case";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pascal-case");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PascalCasePage />}>
            <ToolHelp path="/pascal-case" />
        </ToolPageShell>
    );
}
