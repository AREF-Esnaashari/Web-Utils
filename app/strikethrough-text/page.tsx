import { StrikethroughTextPage } from "@/components/tools/strikethrough-text";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("strikethrough-text");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<StrikethroughTextPage />}>
            <ToolHelp path="/strikethrough-text" />
        </ToolPageShell>
    );
}
