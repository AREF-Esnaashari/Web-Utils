import { ScrollbarStylerPage } from "@/components/tools/scrollbar-styler";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("scrollbar-styler");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ScrollbarStylerPage />}>
            <ToolHelp path="/scrollbar-styler" />
        </ToolPageShell>
    );
}
