/**
 * Issue self-assignment, used by .github/workflows/issue-assign.yml.
 *
 * A contributor comments on an open issue to claim it ("/assign", "can I
 * work on this?", "assign me") and is assigned automatically. "/unassign"
 * releases it. Pure functions here so the rules are unit-tested; the
 * workflow only calls the GitHub API.
 */

/** Most open issues one outside contributor can hold at a time. Maintainers have no limit. */
export const MAX_OPEN_CLAIMS = 2;

/** Roles from GitHub's author_association that are treated as maintainers. */
export const MAINTAINER_ROLES = new Set(["OWNER", "MEMBER", "COLLABORATOR"]);

const CLAIM_PATTERNS = [
    /^\/(assign|take|claim)\b(?!\s*@)/m,
    /\bassign\s+(?:this\s+|it\s+)?(?:issue\s+)?to\s+me\b/,
    /\b(?:please\s+)?assign\s+me\b/,
    /\b(?:can|could|may)\s+i\s+(?:please\s+)?(?:work|take|pick\s+up|handle|do)\b[^?.!\n]{0,30}\b(?:this|it|on\s+this|on\s+it|this\s+issue|this\s+one)\b/,
    /\bi(?:'d|\s+would)\s+(?:like|love)\s+to\s+(?:work\s+on|take|pick\s+up|handle|implement|fix)\b/,
    /\bi\s+(?:want|wish)\s+to\s+(?:work\s+on|take|pick\s+up|implement|fix)\s+(?:this|it)\b/,
    /\bi(?:'ll|\s+will|\s+can)\s+(?:work\s+on|take|pick\s+up|handle)\s+(?:this|it)\b/,
    /\blet\s+me\s+(?:work\s+on|take|handle)\s+(?:this|it)\b/,
];

const UNCLAIM_PATTERN = /^\/(unassign|drop|release)\b/m;

/**
 * Text the contributor wrote themselves: quoted lines ("> ...") and code are
 * removed, so replying to or quoting someone else's claim does not count.
 */
export function ownText(body) {
    return String(body ?? "")
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/`[^`\n]*`/g, " ")
        .split(/\r?\n/)
        .filter((line) => !/^\s*>/.test(line))
        .join("\n")
        .trim();
}

/** "assign", "unassign" or null for an issue comment. */
export function parseAssignCommand(body) {
    const text = ownText(body);
    if (!text) return null;
    if (UNCLAIM_PATTERN.test(text)) return "unassign";
    const lower = text.toLowerCase();
    // Questions about someone else ("can someone work on this?") are not claims.
    if (/\b(?:can|could)\s+(?:someone|anyone|somebody)\b/.test(lower)) return null;
    return CLAIM_PATTERNS.some((pattern) => pattern.test(lower)) ? "assign" : null;
}

/**
 * What to do with a claim.
 * @param {{ user: string, role: string, isBot: boolean, issueOpen: boolean, isPullRequest: boolean,
 *           assignees: string[], openClaims: number }} input
 * @returns {{ action: "assign" | "none", reply: string | null }}
 */
export function decideClaim({ user, role, isBot, issueOpen, isPullRequest, assignees, openClaims }) {
    if (isBot || isPullRequest || !issueOpen) return { action: "none", reply: null };
    const others = assignees.filter((login) => login.toLowerCase() !== user.toLowerCase());
    if (assignees.length > others.length) return { action: "none", reply: null };
    if (others.length > 0) {
        const who = others.map((login) => `@${login}`).join(", ");
        return {
            action: "none",
            reply: `Thanks @${user}! This issue is already assigned to ${who}. Please pick another open issue without an assignee, or ask here if it has gone quiet.`,
        };
    }
    if (!MAINTAINER_ROLES.has(role) && openClaims >= MAX_OPEN_CLAIMS) {
        return {
            action: "none",
            reply: `Thanks @${user}! You already have ${openClaims} open assigned issues, and the limit is ${MAX_OPEN_CLAIMS}. Please finish or release one first (comment \`/unassign\` on it), then claim this one.`,
        };
    }
    return { action: "assign", reply: null };
}

/** The welcome comment once someone is assigned. */
export function assignedReply(user, issueNumber) {
    return [
        `Assigned to @${user}. Thanks for picking this up!`,
        "",
        `- Branch: \`WU-${issueNumber}-<short-slug>\``,
        `- PR title: \`WU-#${issueNumber} <description>\`, and end the PR body with \`Closes #${issueNumber}\``,
        "- Read the [contributing guide](https://github.com/nishanth-kj/Web-Utils/blob/main/docs/CONTRIBUTING.md) before you start.",
        "",
        "Changed your mind? Comment `/unassign` and the issue goes back to the pool.",
    ].join("\n");
}
