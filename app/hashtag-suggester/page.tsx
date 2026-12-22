import { HashtagSuggesterPage } from "@/components/tools/hashtag-suggester";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hashtag-suggester");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HashtagSuggesterPage />}>
            <ToolHelp path="/hashtag-suggester" />
        </ToolPageShell>
    );
}
