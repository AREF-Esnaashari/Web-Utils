import { MarkdownToPdfPage } from "@/components/tools/markdown-to-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-to-pdf");

export default function Page() {
    return <MarkdownToPdfPage />;
}
