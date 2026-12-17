import { UmlPage } from "@/components/uml/uml-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<UmlPage />}>
            <ToolHelp path="/uml" />
        </ToolPageShell>;
}
