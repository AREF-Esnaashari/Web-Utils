import { FacebookCoverImagePage } from "@/components/tools/facebook-cover-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FacebookCoverImagePage />}>
            <ToolHelp path="/facebook-cover-image" />
        </ToolPageShell>
    );
}
