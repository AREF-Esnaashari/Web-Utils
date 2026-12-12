import { ResizePdfToLetterPage } from "@/components/tools/resize-pdf-to-letter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resize-pdf-to-letter");

export default function Page() {
    return <ResizePdfToLetterPage />;
}
