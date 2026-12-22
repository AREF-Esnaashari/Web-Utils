import { SnakeCasePage } from "@/components/tools/snake-case";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("snake-case");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SnakeCasePage />}>
            <ToolHelp path="/snake-case" />
        </ToolPageShell>
    );
}
