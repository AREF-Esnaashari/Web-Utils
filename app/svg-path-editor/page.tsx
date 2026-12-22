import { SvgPathEditorPage } from "@/components/tools/svg-path-editor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-path-editor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SvgPathEditorPage />}>
            <ToolHelp path="/svg-path-editor" />
        </ToolPageShell>
    );
}
