import { MarkdownTableGeneratorPage } from "@/components/tools/markdown-table-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("markdown-table-generator");

export default function Page() {
    return <MarkdownTableGeneratorPage />;
}
