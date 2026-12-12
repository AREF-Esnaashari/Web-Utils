import { PixelArtEditorPage } from "@/components/tools/pixel-art-editor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pixel-art-editor");

export default function Page() {
    return <PixelArtEditorPage />;
}
