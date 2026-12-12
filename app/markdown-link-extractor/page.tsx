import { MarkdownLinkExtractorPage } from "@/components/tools/markdown-link-extractor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-link-extractor");

export default function Page() {
    return <MarkdownLinkExtractorPage />;
}
