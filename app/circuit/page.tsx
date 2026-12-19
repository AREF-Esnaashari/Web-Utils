import { CircuitPage } from "@/app/circuit/_components/circuit-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<CircuitPage />}>
            <ToolHelp path="/circuit" />
        </ToolPageShell>;
}
