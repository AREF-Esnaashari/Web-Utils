import { XpathTesterPage } from "@/components/tools/xpath-tester";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("xpath-tester");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<XpathTesterPage />}>
            <ToolHelp path="/xpath-tester" />
        </ToolPageShell>
    );
}
