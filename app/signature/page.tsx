import { SignaturePage } from "@/components/signature/signature-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";

export default function Page() {
    return <ToolPageShell toolSlot={<SignaturePage />} />;
}
