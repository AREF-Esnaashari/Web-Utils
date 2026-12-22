import { ReverseTextPage } from "@/components/tools/reverse-text";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reverse-text");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ReverseTextPage />}>
            <ToolHelp path="/reverse-text" />
        </ToolPageShell>
    );
}
