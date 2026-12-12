import { HexViewerPage } from "@/components/tools/hex-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hex-viewer");

export default function Page() {
    return <HexViewerPage />;
}
