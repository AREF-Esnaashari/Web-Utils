import { MakeImageSquarePage } from "@/components/tools/make-image-square";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("make-image-square");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MakeImageSquarePage />}>
            <ToolHelp path="/make-image-square" />
        </ToolPageShell>
    );
}
