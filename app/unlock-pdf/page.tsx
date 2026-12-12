import { UnlockPdfPage } from "@/components/tools/unlock-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unlock-pdf");

export default function Page() {
    return <UnlockPdfPage />;
}
