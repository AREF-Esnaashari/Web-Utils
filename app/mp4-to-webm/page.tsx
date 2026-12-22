import { Mp4ToWebmPage } from "@/components/tools/mp4-to-webm";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mp4-to-webm");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<Mp4ToWebmPage />}>
            <ToolHelp path="/mp4-to-webm" />
        </ToolPageShell>
    );
}
