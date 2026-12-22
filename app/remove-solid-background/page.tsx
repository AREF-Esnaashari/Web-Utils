import { RemoveSolidBackgroundPage } from "@/components/tools/remove-solid-background";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-solid-background");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RemoveSolidBackgroundPage />}>
            <ToolHelp path="/remove-solid-background" />
        </ToolPageShell>
    );
}
