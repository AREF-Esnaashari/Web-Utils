/** First paint of homepage cards. ~12 rows at 3 columns. */
export const HOME_INITIAL_TOOLS = 36;
/** Default chip: working tools only, so the first screen is not Coming Soon cards. */
export const HOME_DEFAULT_CATEGORY = "ready";
/** Extra cards mounted each time the homepage sentinel enters view. */
export const HOME_PAGE_TOOLS = 36;

export function sliceToolGroups<T extends { tools: readonly unknown[] }>(
    groups: readonly T[],
    visibleCount: number,
): { groups: T[]; total: number; hasMore: boolean } {
    let remaining = Math.max(0, visibleCount);
    let total = 0;
    const out: T[] = [];
    for (const group of groups) {
        total += group.tools.length;
        if (remaining <= 0) continue;
        const tools = group.tools.slice(0, remaining) as T["tools"];
        remaining -= tools.length;
        out.push({ ...group, tools });
    }
    return { groups: out, total, hasMore: visibleCount < total };
}
