import { VideoConverterPage } from "@/components/tools/video-converter";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("video-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VideoConverterPage />}>
            <ToolHelp path="/video-converter" />
        </ToolPageShell>
    );
}
