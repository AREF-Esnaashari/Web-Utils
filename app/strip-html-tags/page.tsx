import { StripHtmlTagsPage } from "@/components/tools/strip-html-tags";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("strip-html-tags");

export default function Page() {
    return <StripHtmlTagsPage />;
}
