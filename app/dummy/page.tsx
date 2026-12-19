import { DummyFilePage } from "@/app/dummy/_components/dummy-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<DummyFilePage />}>
            <ToolHelp path="/dummy" />
        </ToolPageShell>;
}
