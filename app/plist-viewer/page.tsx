import { PlistViewerPage } from "@/components/tools/plist-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("plist-viewer");

export default function Page() {
    return <PlistViewerPage />;
}
