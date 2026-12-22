import { ScreenshotStudioPage } from "@/components/tools/screenshot-studio";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("screenshot-studio");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ScreenshotStudioPage />}>
            <ToolHelp path="/screenshot-studio" />
        </ToolPageShell>
    );
}
