import { ApkInspectorPage } from "@/components/tools/apk-inspector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("apk-inspector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ApkInspectorPage />}>
            <ToolHelp path="/apk-inspector" />
        </ToolPageShell>
    );
}
