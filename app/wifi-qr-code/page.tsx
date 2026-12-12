import { WifiQrCodePage } from "@/components/tools/wifi-qr-code";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("wifi-qr-code");

export default function Page() {
    return <WifiQrCodePage />;
}
