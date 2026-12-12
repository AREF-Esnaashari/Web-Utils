import { MarkdownDiffPage } from "@/components/tools/markdown-diff";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-diff");

export default function Page() {
    return <MarkdownDiffPage />;
}
