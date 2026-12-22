import { UpsideDownTextPage } from "@/components/tools/upside-down-text";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("upside-down-text");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UpsideDownTextPage />}>
            <ToolHelp path="/upside-down-text" />
        </ToolPageShell>
    );
}
