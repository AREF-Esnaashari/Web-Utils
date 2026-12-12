import { ResizePdfPagesPage } from "@/components/tools/resize-pdf-pages";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resize-pdf-pages");

export default function Page() {
    return <ResizePdfPagesPage />;
}
