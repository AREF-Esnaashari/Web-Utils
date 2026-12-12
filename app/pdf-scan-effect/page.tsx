import { PdfScanEffectPage } from "@/components/tools/pdf-scan-effect";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-scan-effect");

export default function Page() {
    return <PdfScanEffectPage />;
}
