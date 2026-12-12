import { MarkdownFormatterPage } from "@/components/tools/markdown-formatter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-formatter");

export default function Page() {
    return <MarkdownFormatterPage />;
}
