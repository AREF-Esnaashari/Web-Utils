import { WifiQrCodePage } from "@/components/tools/wifi-qr-code";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return <WifiQrCodePage help={<ToolHelp path="/wifi-qr-code" />} />;
}
