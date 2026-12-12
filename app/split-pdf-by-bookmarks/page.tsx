import { SplitPdfByBookmarksPage } from "@/components/tools/split-pdf-by-bookmarks";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("split-pdf-by-bookmarks");

export default function Page() {
    return <SplitPdfByBookmarksPage />;
}
