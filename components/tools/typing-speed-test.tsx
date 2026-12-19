"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { typingSpeedTest } from "@/lib/tools/text";

export function TypingSpeedTestPage() {
    return (
        <TextTool
            name="Typing Speed Test"
            description="Typing Speed Test transforms pasted text on this device."
            transform={(text, fields) => typingSpeedTest(text, fields)}
        />
    );
}
