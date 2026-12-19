import { DummyFilePage } from "@/app/dummy/_components/dummy-page";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<DummyFilePage />}>
            <ToolHelp path="/dummy" />
        </ToolPageShell>;
}
