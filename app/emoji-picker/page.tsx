import { EmojiPickerPage } from "@/components/tools/emoji-picker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("emoji-picker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EmojiPickerPage />}>
            <ToolHelp path="/emoji-picker" />
        </ToolPageShell>
    );
}
