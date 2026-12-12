import { VcardQrCodePage } from "@/components/tools/vcard-qr-code";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vcard-qr-code");

export default function Page() {
    return <VcardQrCodePage />;
}
