import { SystemDesignPage } from "@/components/system-design/system-design-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<SystemDesignPage />}>
            <ToolHelp path="/system-design" />
        </ToolPageShell>;
}
