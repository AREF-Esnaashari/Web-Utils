import { PdfStructureInspectorPage } from "@/components/tools/pdf-structure-inspector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-structure-inspector");

export default function Page() {
    return <PdfStructureInspectorPage />;
}
