/**
 * DOM-free Git command reference data and lookup helpers so the same logic
 * runs in Node tests (vitest) and in the browser component.
 */

export type GitCommandCategory =
    | "Getting started"
    | "Everyday work"
    | "Branching & history"
    | "Syncing"
    | "Fixing mistakes";

export interface GitCommandEntry {
    /** Subcommand name, e.g. `clone` for `git clone`. */
    command: string;
    syntax: string;
    description: string;
    category: GitCommandCategory;
    example: string;
}

export const GIT_COMMAND_CATEGORIES: GitCommandCategory[] = [
    "Getting started",
    "Everyday work",
    "Branching & history",
    "Syncing",
    "Fixing mistakes",
];

export const GIT_COMMANDS: GitCommandEntry[] = [
    // Getting started
    {
        command: "init",
        syntax: "git init [directory]",
        description: "Create an empty Git repository or reinitialize an existing one.",
        category: "Getting started",
        example: "git init my-app",
    },
    {
        command: "clone",
        syntax: "git clone <url> [directory]",
        description: "Clone a repository into a new directory, with its full history.",
        category: "Getting started",
        example: "git clone https://github.com/nishanth-kj/Web-Utils.git",
    },
    {
        command: "config",
        syntax: "git config [--global] <key> <value>",
        description: "Read or set repository or global options such as user.name and user.email.",
        category: "Getting started",
        example: 'git config --global user.name "Ada Lovelace"',
    },
    {
        command: "sparse-checkout",
        syntax: "git sparse-checkout <init|set|add|list>",
        description: "Limit the working tree to a subset of paths in a large repository.",
        category: "Getting started",
        example: "git sparse-checkout set lib components",
    },
    // Everyday work
    {
        command: "status",
        syntax: "git status",
        description: "Show the state of the working tree and staging area: staged, modified and untracked files.",
        category: "Everyday work",
        example: "git status",
    },
    {
        command: "add",
        syntax: "git add <path>...",
        description: "Stage file contents so they are included in the next commit.",
        category: "Everyday work",
        example: "git add components/tools/git-command-reference.tsx",
    },
    {
        command: "diff",
        syntax: "git diff [--cached] [<commit>]",
        description: "Show changes between the working tree, the index and commits.",
        category: "Everyday work",
        example: "git diff --cached",
    },
    {
        command: "commit",
        syntax: "git commit -m \"<message>\"",
        description: "Record the staged changes as a new commit in the repository history.",
        category: "Everyday work",
        example: 'git commit -m "WU-#746 Implement GIT Command Reference"',
    },
    {
        command: "restore",
        syntax: "git restore [--staged] <path>...",
        description: "Restore working-tree files, or unstage files with --staged, discarding local changes to the named paths.",
        category: "Everyday work",
        example: "git restore --staged README.md",
    },
    // Branching & history
    {
        command: "branch",
        syntax: "git branch [-a] [-d] [<name>]",
        description: "List, create or delete branches. -a also lists remote-tracking branches.",
        category: "Branching & history",
        example: "git branch WU-746-git-command-reference",
    },
    {
        command: "checkout",
        syntax: "git checkout <branch> | -- <path>",
        description: "Switch branches or restore working-tree files. Prefer `git switch`/`git restore` for new work.",
        category: "Branching & history",
        example: "git checkout WU-746-git-command-reference",
    },
    {
        command: "switch",
        syntax: "git switch [-c] <branch>",
        description: "Switch to a branch; -c creates it first. The focused replacement for `git checkout <branch>`.",
        category: "Branching & history",
        example: "git switch -c WU-746-git-command-reference",
    },
    {
        command: "merge",
        syntax: "git merge <branch>",
        description: "Join two or more development histories by integrating another branch into the current one.",
        category: "Branching & history",
        example: "git merge upstream/main",
    },
    {
        command: "rebase",
        syntax: "git rebase <base>",
        description: "Reapply commits on top of another base tip for a linear history.",
        category: "Branching & history",
        example: "git rebase upstream/main",
    },
    {
        command: "cherry-pick",
        syntax: "git cherry-pick <commit>",
        description: "Apply the changes introduced by specific existing commits onto the current branch.",
        category: "Branching & history",
        example: "git cherry-pick abc1234",
    },
    {
        command: "tag",
        syntax: "git tag [-a -m \"<msg>\"] [<name>]",
        description: "Create, list or delete named pointers to commits, usually for releases.",
        category: "Branching & history",
        example: 'git tag -a v1.0.0 -m "Release 1.0.0"',
    },
    {
        command: "log",
        syntax: "git log [--oneline] [-<n>]",
        description: "Display commit history, newest first. --oneline and -<n> shorten the output.",
        category: "Branching & history",
        example: "git log --oneline -10",
    },
    {
        command: "show",
        syntax: "git show [<object>]",
        description: "Show details and diff of a commit, tag or other object; defaults to HEAD.",
        category: "Branching & history",
        example: "git show HEAD",
    },
    {
        command: "blame",
        syntax: "git blame <file>",
        description: "Show who last modified each line of a file, and in which commit.",
        category: "Branching & history",
        example: "git blame lib/git-command-reference.ts",
    },
    {
        command: "reflog",
        syntax: "git reflog",
        description: "Show the reflog of HEAD: recent branch and checkout movements, useful after a bad reset or rebase.",
        category: "Branching & history",
        example: "git reflog",
    },
    // Syncing
    {
        command: "remote",
        syntax: "git remote [-v]",
        description: "Manage tracked repositories. -v also prints their URLs for fetch and push.",
        category: "Syncing",
        example: "git remote -v",
    },
    {
        command: "fetch",
        syntax: "git fetch [<remote>]",
        description: "Download objects and refs from another repository without merging them.",
        category: "Syncing",
        example: "git fetch upstream",
    },
    {
        command: "pull",
        syntax: "git pull [<remote> [<branch>]]",
        description: "Fetch from a remote and integrate the result into the current branch.",
        category: "Syncing",
        example: "git pull origin main",
    },
    {
        command: "push",
        syntax: "git push [<remote> [<branch>]]",
        description: "Update remote refs along with the objects they point to.",
        category: "Syncing",
        example: "git push origin WU-746-git-command-reference",
    },
    // Fixing mistakes
    {
        command: "reset",
        syntax: "git reset [--soft|--mixed|--hard] [<commit>]",
        description: "Reset the index and, optionally, the working tree to a commit. --hard discards changes, so take care.",
        category: "Fixing mistakes",
        example: "git reset --soft HEAD~1",
    },
    {
        command: "revert",
        syntax: "git revert <commit>",
        description: "Create a new commit that undoes an earlier commit — the safe way to undo shared history.",
        category: "Fixing mistakes",
        example: "git revert abc1234",
    },
    {
        command: "stash",
        syntax: "git stash [push|pop|list]",
        description: "Stash changes in a dirty working directory to return to a clean tree, then reapply them later.",
        category: "Fixing mistakes",
        example: "git stash push -m \"wip\"",
    },
    {
        command: "clean",
        syntax: "git clean [-f] [-d] [-n]",
        description: "Remove untracked files and directories. -n previews, -f forces, -d recurses into directories.",
        category: "Fixing mistakes",
        example: "git clean -n -d",
    },
];

const BY_COMMAND = new Map(GIT_COMMANDS.map((entry) => [entry.command, entry]));

/**
 * Extract the subcommand word from a line such as `git clone <url>`,
 * `GIT STATUS`, ` clone ` or `sparse-checkout set lib`. Returns "" for
 * empty input. Unknown words are returned as-is so callers can say so.
 */
export function gitSubcommand(input: string): string {
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) return "";
    const withoutGit = trimmed.startsWith("git ") || trimmed === "git" ? trimmed.slice(3).trim() : trimmed;
    return withoutGit.split(/\s+/)[0] ?? "";
}

/** Look up a single entry from `git clone`, `clone`, `git clone <url>` etc. */
export function lookupGitCommand(input: string): GitCommandEntry | undefined {
    const subcommand = gitSubcommand(input);
    return subcommand ? BY_COMMAND.get(subcommand) : undefined;
}

export function formatGitCommand(entry: GitCommandEntry): string {
    return [
        `${entry.syntax.split(" ")[0]} ${entry.command} — ${entry.description}`,
        `Syntax: ${entry.syntax}`,
        `Example: ${entry.example}`,
    ].join("\n");
}

/** One-line-per-command explanation used by the catalog runner. */
export function explainGitCommand(input: string): string {
    const subcommand = gitSubcommand(input);
    if (!subcommand) return "Enter a git command to get its reference (e.g., 'git clone', 'git status', 'git commit').";
    const entry = BY_COMMAND.get(subcommand);
    if (!entry) {
        return `git ${subcommand} — Unknown command. Try 'git status', 'git clone' or 'git commit'.`;
    }
    return `git ${entry.command} — ${entry.description} (Syntax: ${entry.syntax})`;
}

/**
 * Explain every non-empty line of `text`. Blank input gets the prompt the
 * catalog tests expect; unknown commands are reported as unknown rather
 * than given a fabricated description.
 */
export function runGitCommandReference(text: string): string {
    const commands = text.split(/\n/).filter((line) => line.trim());
    if (commands.length === 0) {
        return "Enter a git command to get its reference (e.g., 'git clone', 'git status', 'git commit').";
    }
    return commands.map(explainGitCommand).join("\n");
}

/** Case-insensitive search over command, syntax, description, category and example. */
export function searchGitCommands(query: string): GitCommandEntry[] {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [...GIT_COMMANDS];
    return GIT_COMMANDS.filter((entry) => {
        const haystack = `${entry.command} ${entry.syntax} ${entry.description} ${entry.category} ${entry.example}`.toLowerCase();
        return terms.every((term) => haystack.includes(term));
    });
}

export function gitCommandsByCategory(category: string): GitCommandEntry[] {
    if (!category || category === "All") return [...GIT_COMMANDS];
    return GIT_COMMANDS.filter((entry) => entry.category === category);
}
