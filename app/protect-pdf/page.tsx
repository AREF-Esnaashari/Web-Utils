import { ProtectPdfPage } from "@/components/tools/protect-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("protect-pdf");

export default function Page() {
    return <ProtectPdfPage />;
}
