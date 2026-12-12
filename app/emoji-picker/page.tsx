import { EmojiPickerPage } from "@/components/tools/emoji-picker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("emoji-picker");

export default function Page() {
    return <EmojiPickerPage />;
}
