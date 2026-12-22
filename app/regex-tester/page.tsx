import { RegexTesterPage } from "@/components/tools/regex-tester";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-tester");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RegexTesterPage />}>
            <ToolHelp path="/regex-tester" />
        </ToolPageShell>
    );
}
