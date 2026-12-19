import { describe, expect, it } from "vitest";
import { MAX_OPEN_CLAIMS, assignedReply, decideClaim, ownText, parseAssignCommand } from "../../scripts/issue-assign.mjs";

describe("parseAssignCommand", () => {
    it.each([
        "/assign",
        "/take",
        "/claim",
        "Can I work on this?",
        "can i please work on this issue",
        "Could I take this one?",
        "May I pick up this?",
        "I'd like to work on this!",
        "I would love to implement this",
        "I want to work on this",
        "I'll work on this",
        "I can take this",
        "Let me work on this.",
        "Please assign me",
        "Assign this issue to me please",
        "Hi! I'm a student.\n/assign",
    ])("treats %j as a claim", (body) => {
        expect(parseAssignCommand(body)).toBe("assign");
    });

    it.each(["/unassign", "/drop", "Sorry, no time.\n/unassign"])("treats %j as releasing the issue", (body) => {
        expect(parseAssignCommand(body)).toBe("unassign");
    });

    it.each([
        "Can someone work on this?",
        "Could anyone take this?",
        "This is a great idea!",
        "Thanks, looks good",
        "> can I work on this?\nSure, go ahead",
        "Run `/assign` to claim an issue",
        "```\n/assign\n```",
        "/assign @someone-else",
        "",
    ])("ignores %j", (body) => {
        expect(parseAssignCommand(body)).toBeNull();
    });
});

describe("ownText", () => {
    it("drops quoted lines and code", () => {
        expect(ownText("> quoted\nmine `code` here\n```\nblock\n```")).toBe("mine   here");
    });
});

describe("decideClaim", () => {
    const base = { user: "ana", role: "CONTRIBUTOR", isBot: false, issueOpen: true, isPullRequest: false, assignees: [] as string[], openClaims: 0 };

    it("assigns an open, unassigned issue", () => {
        expect(decideClaim(base)).toEqual({ action: "assign", reply: null });
    });

    it("says who has it when someone else is assigned", () => {
        const decision = decideClaim({ ...base, assignees: ["bob"] });
        expect(decision.action).toBe("none");
        expect(decision.reply).toContain("@bob");
    });

    it("does nothing when the commenter already has it", () => {
        expect(decideClaim({ ...base, assignees: ["Ana"] })).toEqual({ action: "none", reply: null });
    });

    it("limits how many open issues a contributor can hold", () => {
        const decision = decideClaim({ ...base, openClaims: MAX_OPEN_CLAIMS });
        expect(decision.action).toBe("none");
        expect(decision.reply).toContain("/unassign");
        expect(decideClaim({ ...base, openClaims: MAX_OPEN_CLAIMS - 1 }).action).toBe("assign");
    });

    it("does not limit maintainers", () => {
        expect(decideClaim({ ...base, role: "OWNER", openClaims: 10 }).action).toBe("assign");
    });

    it("ignores bots, pull requests and closed issues", () => {
        expect(decideClaim({ ...base, isBot: true }).action).toBe("none");
        expect(decideClaim({ ...base, isPullRequest: true }).action).toBe("none");
        expect(decideClaim({ ...base, issueOpen: false }).action).toBe("none");
    });
});

describe("assignedReply", () => {
    it("gives the branch and PR naming for the issue", () => {
        const text = assignedReply("ana", 275);
        expect(text).toContain("@ana");
        expect(text).toContain("WU-275-<short-slug>");
        expect(text).toContain("Closes #275");
    });
});
