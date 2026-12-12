import { QrCodeGeneratorPage } from "@/components/tools/qr-code-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("qr-code-generator");

export default function Page() {
    return <QrCodeGeneratorPage />;
}
