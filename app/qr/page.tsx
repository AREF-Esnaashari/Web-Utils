import { QrCodePage } from "@/app/qr/_components/qr-code-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<QrCodePage />}>
            <ToolHelp path="/qr" />
        </ToolPageShell>;
}
