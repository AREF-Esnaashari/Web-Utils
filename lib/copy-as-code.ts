import { getLanguage } from "@/lib/constants/formats";
import { formatMultipleJson } from "./json-parser";

/**
 * Clipboard payload for the editor Copy button: pretty JSON when the file is
 * JSON, always wrapped in a markdown fence so Telegram and other chats paste
 * it as a code block.
 */
export function copyAsCode(content: string, format: string): string {
    const body = format.toLowerCase() === "json" ? formatMultipleJson(content) : content;
    return wrapAsFencedCode(body, getLanguage(format));
}

/** CommonMark fence: one backtick longer than the longest run in the body. */
export function wrapAsFencedCode(content: string, language: string): string {
    const runs = content.match(/`+/g) ?? [];
    const longest = runs.reduce((max, run) => Math.max(max, run.length), 2);
    const ticks = "`".repeat(longest + 1);
    const lang = language.replace(/[`\r\n]/g, "");
    return `${ticks}${lang}\n${content}\n${ticks}`;
}
