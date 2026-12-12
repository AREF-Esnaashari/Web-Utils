import { ExifEditorPage } from "@/components/tools/exif-editor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("exif-editor");

export default function Page() {
    return <ExifEditorPage />;
}
