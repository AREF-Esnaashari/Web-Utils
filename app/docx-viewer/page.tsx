import { DocxViewerPage } from "@/components/tools/docx-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("docx-viewer");

export default function Page() {
    return <DocxViewerPage />;
}
