import { GifMakerPage } from "@/components/tools/gif-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GifMakerPage />}>
            <ToolHelp path="/gif-maker" />
        </ToolPageShell>
    );
}
