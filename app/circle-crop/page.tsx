import { CircleCropPage } from "@/components/tools/circle-crop";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("circle-crop");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CircleCropPage />}>
            <ToolHelp path="/circle-crop" />
        </ToolPageShell>
    );
}
