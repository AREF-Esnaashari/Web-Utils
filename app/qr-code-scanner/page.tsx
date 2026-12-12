import { QrCodeScannerPage } from "@/components/tools/qr-code-scanner";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("qr-code-scanner");

export default function Page() {
    return <QrCodeScannerPage />;
}
