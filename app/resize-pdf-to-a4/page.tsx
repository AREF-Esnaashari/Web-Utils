import { ResizePdfToA4Page } from "@/components/tools/resize-pdf-to-a4";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resize-pdf-to-a4");

export default function Page() {
    return <ResizePdfToA4Page />;
}
