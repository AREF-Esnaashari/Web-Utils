import { RichTextToMarkdownPage } from "@/components/tools/rich-text-to-markdown";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rich-text-to-markdown");

export default function Page() {
    return <RichTextToMarkdownPage />;
}
