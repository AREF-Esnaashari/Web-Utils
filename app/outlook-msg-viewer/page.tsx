import { OutlookMsgViewerPage } from "@/components/tools/outlook-msg-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("outlook-msg-viewer");

export default function Page() {
    return <OutlookMsgViewerPage />;
}
