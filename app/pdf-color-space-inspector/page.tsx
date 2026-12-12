import { PdfColorSpaceInspectorPage } from "@/components/tools/pdf-color-space-inspector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-color-space-inspector");

export default function Page() {
    return <PdfColorSpaceInspectorPage />;
}
