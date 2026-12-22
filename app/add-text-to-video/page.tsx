import { AddTextToVideoPage } from "@/components/tools/add-text-to-video";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-text-to-video");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AddTextToVideoPage />}>
            <ToolHelp path="/add-text-to-video" />
        </ToolPageShell>
    );
}
