import { ThreadSplitterPage } from "@/components/tools/thread-splitter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("thread-splitter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ThreadSplitterPage />}>
            <ToolHelp path="/thread-splitter" />
        </ToolPageShell>
    );
}
