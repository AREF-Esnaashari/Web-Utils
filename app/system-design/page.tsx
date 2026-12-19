import { SystemDesignPage } from "@/app/system-design/_components/system-design-page";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<SystemDesignPage />}>
            <ToolHelp path="/system-design" />
        </ToolPageShell>;
}
