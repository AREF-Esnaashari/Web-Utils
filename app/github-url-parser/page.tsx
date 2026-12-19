import { GithubUrlParserPage } from "@/components/tools/github-url-parser";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("github-url-parser");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GithubUrlParserPage />}>
            <ToolHelp path="/github-url-parser" />
        </ToolPageShell>
    );
}
