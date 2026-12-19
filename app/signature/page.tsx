import { SignaturePage } from "@/app/signature/_components/signature-page";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<SignaturePage />}>
            <ToolHelp path="/signature" />
        </ToolPageShell>;
}
