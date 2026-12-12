import { NotebookViewerPage } from "@/components/tools/notebook-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("notebook-viewer");

export default function Page() {
    return <NotebookViewerPage />;
}
