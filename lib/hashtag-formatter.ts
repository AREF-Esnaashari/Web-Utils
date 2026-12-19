export interface HashtagOptions { separator: "space" | "newline"; deduplicate: boolean; }
export function formatHashtags(input: string, options: HashtagOptions = { separator: "space", deduplicate: true }): string {
    if (typeof input !== "string" || !input.trim()) throw new Error("Enter one or more hashtags or words.");
    if (!["space", "newline"].includes(options.separator) || typeof options.deduplicate !== "boolean") throw new Error("Choose valid formatting options.");
    const tokens = input.split(/[\s,]+/u).filter(Boolean);
    const seen = new Set<string>();
    const tags: string[] = [];
    for (const token of tokens) {
        const tag = token.replace(/^#+/u, "");
        if (!tag || !/^[\p{L}\p{M}\p{N}_]+$/u.test(tag) || !/[\p{L}_]/u.test(tag)) {
            throw new Error(`Invalid hashtag "${token}". Use letters, numbers and underscores, with at least one letter or underscore.`);
        }
        const key = tag.normalize("NFC").toLocaleLowerCase("und");
        if (!options.deduplicate || !seen.has(key)) tags.push(`#${tag}`);
        seen.add(key);
    }
    if (!tags.length) throw new Error("Enter one or more hashtags or words.");
    return tags.join(options.separator === "space" ? " " : "\n");
}
