import { PdfLetterheadOverlayPage } from "@/components/tools/pdf-letterhead-overlay";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-letterhead-overlay");

export default function Page() {
    return <PdfLetterheadOverlayPage />;
}
