import { SystemDesignPage } from "@/components/system-design/system-design-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";

export default function Page() {
    return <ToolPageShell toolSlot={<SystemDesignPage />} />;
}
