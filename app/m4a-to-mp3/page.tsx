import { M4aToMp3Page } from "@/components/tools/m4a-to-mp3";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("m4a-to-mp3");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<M4aToMp3Page />}>
            <ToolHelp path="/m4a-to-mp3" />
        </ToolPageShell>
    );
}
