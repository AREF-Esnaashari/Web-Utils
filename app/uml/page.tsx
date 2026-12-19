import { UmlPage } from "@/app/uml/_components/uml-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<UmlPage />}>
            <ToolHelp path="/uml" />
        </ToolPageShell>;
}
