import { FacebookCoverImagePage } from "@/components/tools/facebook-cover-image";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FacebookCoverImagePage />}>
            <ToolHelp path="/facebook-cover-image" />
        </ToolPageShell>
    );
}
