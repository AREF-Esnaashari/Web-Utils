import { MarkdownToHtmlPage } from "@/components/tools/markdown-to-html";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-to-html");

export default function Page() {
    return <MarkdownToHtmlPage />;
}
