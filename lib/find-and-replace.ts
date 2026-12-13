export interface FindAndReplaceOptions {
    caseSensitive?: boolean;
    replaceAll?: boolean;
}

export interface FindAndReplaceResult {
    text: string;
    count: number;
    error?: string;
}

export function findAndReplace(
    text: string,
    find: string,
    replace: string,
    options: FindAndReplaceOptions = { caseSensitive: true, replaceAll: true }
): FindAndReplaceResult {
    if (find === "") {
        return { text, count: 0, error: "Find string cannot be empty" };
    }

    const caseSensitive = options.caseSensitive ?? true;
    const replaceAll = options.replaceAll ?? true;

    // Remove existing backslash escapes first (e.g. "a\+b" -> "a+b")
    // so the general escape below doesn't double-escape the backslash
    const unescapedFind = find.replace(/\\([.*+?^${}()|[\]])/g, "$1");
    const escapedFind = unescapedFind.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const flags = caseSensitive ? "g" : "gi";
    const pattern = new RegExp(escapedFind, flags);

    if (replaceAll) {
        let match;
        let totalCount = 0;
        const updatedChunks: string[] = [];
        let lastIndex = 0;
        while ((match = pattern.exec(text)) !== null) {
            totalCount++;
            updatedChunks.push(text.substring(lastIndex, match.index));
            updatedChunks.push(replace);
            lastIndex = pattern.lastIndex;
        }
        updatedChunks.push(text.substring(lastIndex));
        const newText = updatedChunks.join("");
        return { text: newText, count: totalCount, error: undefined };
    } else {
        const match = pattern.exec(text);
        if (!match) {
            return { text, count: 0, error: undefined };
        }
        const newText =
            text.substring(0, match.index) + replace + text.substring(match.index + match[0].length);
        return { text: newText, count: 1, error: undefined };
    }
}