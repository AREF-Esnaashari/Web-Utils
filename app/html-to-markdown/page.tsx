import { HtmlToMarkdownPage } from "@/components/tools/html-to-markdown";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-to-markdown");

export default function Page() {
    return <HtmlToMarkdownPage />;
}
