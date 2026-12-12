import { DocxToMarkdownPage } from "@/components/tools/docx-to-markdown";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("docx-to-markdown");

export default function Page() {
    return <DocxToMarkdownPage />;
}
