import { ExifViewerPage } from "@/components/tools/exif-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("exif-viewer");

export default function Page() {
    return <ExifViewerPage />;
}
