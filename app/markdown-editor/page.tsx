import { MarkdownEditorPage } from "@/components/tools/markdown-editor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-editor");

export default function Page() {
    return <MarkdownEditorPage />;
}
