"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { emojiPicker } from "@/lib/tools/text";

export function EmojiPickerPage() {
    return (
        <TextTool
            name="Emoji Picker"
            description="Emoji Picker builds social or marketing text on this device."
            transform={(text, fields) => emojiPicker(text, fields)}
        />
    );
}
