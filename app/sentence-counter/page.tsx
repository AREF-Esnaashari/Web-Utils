import { SentenceCounterPage } from "@/components/tools/sentence-counter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sentence-counter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SentenceCounterPage />}>
            <ToolHelp path="/sentence-counter" />
        </ToolPageShell>
    );
}
