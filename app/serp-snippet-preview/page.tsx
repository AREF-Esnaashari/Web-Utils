import { SerpSnippetPreviewPage } from "@/components/tools/serp-snippet-preview";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("serp-snippet-preview");

export default function Page() {
    return <SerpSnippetPreviewPage />;
}
