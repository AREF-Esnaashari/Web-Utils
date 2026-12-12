import { PptxToPdfPage } from "@/components/tools/pptx-to-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pptx-to-pdf");

export default function Page() {
    return <PptxToPdfPage />;
}
