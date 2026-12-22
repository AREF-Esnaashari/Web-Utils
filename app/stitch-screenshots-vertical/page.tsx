import { StitchScreenshotsVerticalPage } from "@/components/tools/stitch-screenshots-vertical";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("stitch-screenshots-vertical");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<StitchScreenshotsVerticalPage />}>
            <ToolHelp path="/stitch-screenshots-vertical" />
        </ToolPageShell>
    );
}
