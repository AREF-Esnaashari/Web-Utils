import { CubicBezierEditorPage } from "@/components/tools/cubic-bezier-editor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cubic-bezier-editor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CubicBezierEditorPage />}>
            <ToolHelp path="/cubic-bezier-editor" />
        </ToolPageShell>
    );
}
