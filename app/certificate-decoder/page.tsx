import { CertificateDecoderPage } from "@/components/tools/certificate-decoder";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("certificate-decoder");

export default function Page() {
    return <CertificateDecoderPage />;
}
