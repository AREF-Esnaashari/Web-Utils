import { ReplaceColorPage } from "@/components/tools/replace-color";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("replace-color");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ReplaceColorPage />}>
            <ToolHelp path="/replace-color" />
        </ToolPageShell>
    );
}
