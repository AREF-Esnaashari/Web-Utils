import { RotateFlipVideoPage } from "@/components/tools/rotate-flip-video";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rotate-flip-video");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RotateFlipVideoPage />}>
            <ToolHelp path="/rotate-flip-video" />
        </ToolPageShell>
    );
}
