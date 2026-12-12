import { MarkdownTocGeneratorPage } from "@/components/tools/markdown-toc-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-toc-generator");

export default function Page() {
    return <MarkdownTocGeneratorPage />;
}
