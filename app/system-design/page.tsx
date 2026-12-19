import { SystemDesignPage } from "@/app/system-design/_components/system-design-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<SystemDesignPage />}>
            <ToolHelp path="/system-design" />
        </ToolPageShell>;
}
