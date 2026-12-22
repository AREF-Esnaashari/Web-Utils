import { ColorizeImagePage } from "@/components/tools/colorize-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("colorize-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ColorizeImagePage />}>
            <ToolHelp path="/colorize-image" />
        </ToolPageShell>
    );
}
