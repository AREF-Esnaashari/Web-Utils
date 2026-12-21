import { WifiQrCodePage } from "@/components/tools/wifi-qr-code";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WifiQrCodePage />}>
            <ToolHelp path="/wifi-qr-code" />
        </ToolPageShell>
    );
}
