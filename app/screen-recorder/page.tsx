import { ScreenRecorderPage } from "@/components/tools/screen-recorder";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("screen-recorder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ScreenRecorderPage />}>
            <ToolHelp path="/screen-recorder" />
        </ToolPageShell>
    );
}
