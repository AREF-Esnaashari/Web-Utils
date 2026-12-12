import { RedactPdfPage } from "@/components/tools/redact-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("redact-pdf");

export default function Page() {
    return <RedactPdfPage />;
}
