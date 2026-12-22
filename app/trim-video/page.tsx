import { TrimVideoPage } from "@/components/tools/trim-video";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("trim-video");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TrimVideoPage />}>
            <ToolHelp path="/trim-video" />
        </ToolPageShell>
    );
}
