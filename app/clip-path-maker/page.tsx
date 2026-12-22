import { ClipPathMakerPage } from "@/components/tools/clip-path-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("clip-path-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ClipPathMakerPage />}>
            <ToolHelp path="/clip-path-maker" />
        </ToolPageShell>
    );
}
