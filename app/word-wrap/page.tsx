import { WordWrapPage } from "@/components/tools/word-wrap";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("word-wrap");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WordWrapPage />}>
            <ToolHelp path="/word-wrap" />
        </ToolPageShell>
    );
}
