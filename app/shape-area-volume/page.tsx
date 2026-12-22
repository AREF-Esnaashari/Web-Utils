import { ShapeAreaVolumePage } from "@/components/tools/shape-area-volume";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("shape-area-volume");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ShapeAreaVolumePage />}>
            <ToolHelp path="/shape-area-volume" />
        </ToolPageShell>
    );
}
