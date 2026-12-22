import { Mp3ToWavPage } from "@/components/tools/mp3-to-wav";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mp3-to-wav");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<Mp3ToWavPage />}>
            <ToolHelp path="/mp3-to-wav" />
        </ToolPageShell>
    );
}
