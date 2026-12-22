import { RegexMatchExtractorPage } from "@/components/tools/regex-match-extractor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-match-extractor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RegexMatchExtractorPage />}>
            <ToolHelp path="/regex-match-extractor" />
        </ToolPageShell>
    );
}
