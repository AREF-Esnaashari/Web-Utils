import { PathCasePage } from "@/components/tools/path-case";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("path-case");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PathCasePage />}>
            <ToolHelp path="/path-case" />
        </ToolPageShell>
    );
}
