import { AudioTagEditorPage } from "@/components/tools/audio-tag-editor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("audio-tag-editor");

export default function Page() {
    return <AudioTagEditorPage />;
}
