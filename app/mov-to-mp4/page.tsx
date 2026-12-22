import { MovToMp4Page } from "@/components/tools/mov-to-mp4";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mov-to-mp4");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MovToMp4Page />}>
            <ToolHelp path="/mov-to-mp4" />
        </ToolPageShell>
    );
}
