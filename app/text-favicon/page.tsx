import { TextFaviconPage } from "@/components/tools/text-favicon";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-favicon");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextFaviconPage />}>
            <ToolHelp path="/text-favicon" />
        </ToolPageShell>
    );
}
