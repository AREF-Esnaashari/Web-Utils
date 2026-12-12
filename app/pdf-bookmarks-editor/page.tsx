import { PdfBookmarksEditorPage } from "@/components/tools/pdf-bookmarks-editor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-bookmarks-editor");

export default function Page() {
    return <PdfBookmarksEditorPage />;
}
