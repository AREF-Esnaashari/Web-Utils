import { EmlViewerPage } from "@/components/tools/eml-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("eml-viewer");

export default function Page() {
    return <EmlViewerPage />;
}
