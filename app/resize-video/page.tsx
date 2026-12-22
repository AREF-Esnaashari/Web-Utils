import { ResizeVideoPage } from "@/components/tools/resize-video";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resize-video");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ResizeVideoPage />}>
            <ToolHelp path="/resize-video" />
        </ToolPageShell>
    );
}
