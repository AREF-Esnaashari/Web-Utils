import { PdfFontInspectorPage } from "@/components/tools/pdf-font-inspector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-font-inspector");

export default function Page() {
    return <PdfFontInspectorPage />;
}
