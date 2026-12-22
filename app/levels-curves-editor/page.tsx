import { LevelsCurvesEditorPage } from "@/components/tools/levels-curves-editor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("levels-curves-editor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LevelsCurvesEditorPage />}>
            <ToolHelp path="/levels-curves-editor" />
        </ToolPageShell>
    );
}
