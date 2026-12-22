import { JsonpathTesterPage } from "@/components/tools/jsonpath-tester";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jsonpath-tester");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonpathTesterPage />}>
            <ToolHelp path="/jsonpath-tester" />
        </ToolPageShell>
    );
}
