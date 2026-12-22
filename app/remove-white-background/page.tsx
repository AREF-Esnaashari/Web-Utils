import { RemoveWhiteBackgroundPage } from "@/components/tools/remove-white-background";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-white-background");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RemoveWhiteBackgroundPage />}>
            <ToolHelp path="/remove-white-background" />
        </ToolPageShell>
    );
}
