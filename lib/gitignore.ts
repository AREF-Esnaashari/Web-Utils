/**
 * DOM-free .gitignore template library, validator, and generator used by
 * /gitignore-generator and the MCP server.
 */

export type GitignoreCategoryId = "language" | "framework" | "secrets" | "editor" | "os";

export interface GitignoreTemplate {
    id: string;
    label: string;
    category: GitignoreCategoryId;
    aliases?: readonly string[];
    patterns: readonly string[];
}

export const GITIGNORE_CATEGORY_LABELS: Record<GitignoreCategoryId, string> = {
    language: "Languages & Runtimes",
    framework: "Frameworks & Tools",
    secrets: "Secrets & Config",
    editor: "Editors & IDEs",
    os: "Operating Systems",
};

export const GITIGNORE_TEMPLATES: readonly GitignoreTemplate[] = [
    {
        id: "node",
        label: "Node.js",
        category: "language",
        aliases: ["nodejs", "npm", "pnpm", "yarn", "javascript", "js", "typescript", "ts"],
        patterns: [
            "node_modules/",
            "npm-debug.log*",
            "yarn-debug.log*",
            "yarn-error.log*",
            "pnpm-debug.log*",
            ".pnpm-store/",
            ".npm",
            ".eslintcache",
            "*.tsbuildinfo",
            "coverage/",
            ".nyc_output/",
        ],
    },
    {
        id: "python",
        label: "Python",
        category: "language",
        aliases: ["py", "pip", "pytest", "poetry"],
        patterns: [
            "__pycache__/",
            "*.py[cod]",
            "*$py.class",
            ".Python",
            "venv/",
            ".venv/",
            "ENV/",
            "build/",
            "dist/",
            "*.egg-info/",
            ".pytest_cache/",
            ".mypy_cache/",
            ".ruff_cache/",
            ".coverage",
            "htmlcov/",
        ],
    },
    {
        id: "java",
        label: "Java",
        category: "language",
        aliases: ["maven", "gradle", "jvm"],
        patterns: [
            "*.class",
            "*.log",
            "*.jar",
            "*.war",
            "*.ear",
            "target/",
            ".gradle/",
            "build/",
            "hs_err_pid*",
        ],
    },
    {
        id: "go",
        label: "Go",
        category: "language",
        aliases: ["golang"],
        patterns: [
            "*.exe",
            "*.exe~",
            "*.dll",
            "*.so",
            "*.dylib",
            "*.test",
            "*.out",
            "vendor/",
            "bin/",
        ],
    },
    {
        id: "rust",
        label: "Rust",
        category: "language",
        aliases: ["cargo", "rs"],
        patterns: ["target/", "**/*.rs.bk", "*.pdb"],
    },
    {
        id: "dotnet",
        label: ".NET / C#",
        category: "language",
        aliases: ["csharp", "c#", "aspnet"],
        patterns: [
            "bin/",
            "obj/",
            "*.user",
            "*.suo",
            "*.userosscache",
            ".vs/",
            "packages/",
            "TestResults/",
            "*.nupkg",
        ],
    },
    {
        id: "php",
        label: "PHP",
        category: "language",
        aliases: ["composer", "laravel"],
        patterns: ["vendor/", "composer.phar", ".phpunit.result.cache", "*.log"],
    },
    {
        id: "ruby",
        label: "Ruby",
        category: "language",
        aliases: ["rails", "bundler"],
        patterns: ["*.gem", "*.rbc", ".bundle/", "vendor/bundle/", "coverage/", ".byebug_history"],
    },
    {
        id: "cpp",
        label: "C / C++",
        category: "language",
        aliases: ["c", "c++", "cmake"],
        patterns: [
            "*.o",
            "*.obj",
            "*.so",
            "*.dylib",
            "*.dll",
            "*.a",
            "*.lib",
            "*.out",
            "*.exe",
            "build/",
            "cmake-build-*/",
        ],
    },
    {
        id: "swift",
        label: "Swift / Xcode",
        category: "language",
        aliases: ["xcode", "ios"],
        patterns: [
            "build/",
            "DerivedData/",
            "*.xcuserstate",
            "*.xcuserdata",
            ".build/",
            "Packages/",
        ],
    },
    {
        id: "nextjs",
        label: "Next.js",
        category: "framework",
        aliases: ["next"],
        patterns: ["/.next/", "/out/", ".vercel", "next-env.d.ts"],
    },
    {
        id: "react",
        label: "React / Vite",
        category: "framework",
        aliases: ["vite"],
        patterns: ["dist/", "dist-ssr/", "*.local", ".vite/"],
    },
    {
        id: "vue",
        label: "Vue / Nuxt",
        category: "framework",
        aliases: ["nuxt"],
        patterns: [".nuxt/", ".output/", "dist/", ".nitro/", ".cache/"],
    },
    {
        id: "django",
        label: "Django",
        category: "framework",
        patterns: ["*.log", "local_settings.py", "db.sqlite3", "db.sqlite3-journal", "/media", "/staticfiles"],
    },
    {
        id: "flutter",
        label: "Flutter / Dart",
        category: "framework",
        aliases: ["dart"],
        patterns: [
            ".dart_tool/",
            ".flutter-plugins",
            ".flutter-plugins-dependencies",
            ".packages",
            ".pub-cache/",
            "build/",
        ],
    },
    {
        id: "terraform",
        label: "Terraform",
        category: "framework",
        aliases: ["tf"],
        patterns: [
            ".terraform/",
            "*.tfstate",
            "*.tfstate.*",
            "crash.log",
            "*.tfvars",
            "override.tf",
            "override.tf.json",
        ],
    },
    {
        id: "docker",
        label: "Docker",
        category: "framework",
        aliases: ["compose"],
        patterns: ["docker-compose.override.yml", ".docker/"],
    },
    {
        id: "env",
        label: "Env & Secrets",
        category: "secrets",
        aliases: ["dotenv", "secrets"],
        patterns: [".env", ".env.local", ".env.*.local", "*.pem", "*.key"],
    },
    {
        id: "vscode",
        label: "VS Code",
        category: "editor",
        aliases: ["code"],
        patterns: [
            ".vscode/*",
            "!.vscode/extensions.json",
            "!.vscode/settings.json",
            "!.vscode/tasks.json",
            "!.vscode/launch.json",
            "*.code-workspace",
        ],
    },
    {
        id: "jetbrains",
        label: "JetBrains IDEs",
        category: "editor",
        aliases: ["idea", "intellij", "webstorm", "pycharm"],
        patterns: [".idea/", "*.iml", "*.iws", "*.ipr", "out/"],
    },
    {
        id: "vim",
        label: "Vim / Neovim",
        category: "editor",
        aliases: ["neovim", "nvim"],
        patterns: ["*.swp", "*.swo", "*~", "[._]*.s[a-v][a-z]", ".netrwhist"],
    },
    {
        id: "macos",
        label: "macOS",
        category: "os",
        aliases: ["mac", "osx"],
        patterns: [".DS_Store", ".AppleDouble", ".LSOverride", "._*", ".Spotlight-V100", ".Trashes"],
    },
    {
        id: "windows",
        label: "Windows",
        category: "os",
        aliases: ["win", "win32"],
        patterns: ["Thumbs.db", "Thumbs.db:encryptable", "ehthumbs.db", "Desktop.ini", "$RECYCLE.BIN/", "*.lnk"],
    },
    {
        id: "linux",
        label: "Linux",
        category: "os",
        patterns: ["*~", ".fuse_hidden*", ".directory", ".Trash-*", ".nfs*"],
    },
] as const;

export const GITIGNORE_STACK_PRESETS: readonly {
    id: string;
    label: string;
    templates: readonly string[];
}[] = [
    { id: "nextjs-stack", label: "Next.js + Node", templates: ["node", "nextjs", "env", "vscode", "macos"] },
    { id: "python-stack", label: "Python + Django", templates: ["python", "django", "env", "vscode", "macos"] },
    { id: "rust-stack", label: "Rust", templates: ["rust", "vscode", "macos", "linux"] },
    { id: "go-stack", label: "Go + Docker", templates: ["go", "docker", "env", "vscode"] },
];

export interface GitignoreOptions {
    templates: string[];
    customPatterns: string;
    includeComments: boolean;
    deduplicate: boolean;
    sortPatterns: boolean;
    trailingNewline: boolean;
}

export const DEFAULT_GITIGNORE_OPTIONS: GitignoreOptions = {
    templates: ["node", "env", "vscode", "macos"],
    customPatterns: "",
    includeComments: true,
    deduplicate: true,
    sortPatterns: false,
    trailingNewline: true,
};

export interface GitignoreResult {
    content: string;
    templates: GitignoreTemplate[];
    ruleCount: number;
    duplicatesRemoved: number;
}

const TEMPLATE_BY_KEY = (() => {
    const map = new Map<string, GitignoreTemplate>();
    for (const template of GITIGNORE_TEMPLATES) {
        map.set(template.id.toLowerCase(), template);
        map.set(template.label.toLowerCase(), template);
        for (const alias of template.aliases ?? []) {
            map.set(alias.toLowerCase(), template);
        }
    }
    return map;
})();

export function resolveGitignoreTemplates(rawTemplates: readonly string[]): GitignoreTemplate[] {
    const resolved: GitignoreTemplate[] = [];
    const seenIds = new Set<string>();
    for (const raw of rawTemplates) {
        const key = raw.trim().toLowerCase();
        if (!key) continue;
        const match = TEMPLATE_BY_KEY.get(key);
        if (!match) {
            throw new Error(
                `Unknown template "${raw.trim()}". Try templates such as node, python, nextjs, vscode or macos.`,
            );
        }
        if (!seenIds.has(match.id)) {
            seenIds.add(match.id);
            resolved.push(match);
        }
    }
    return resolved;
}

export function filterGitignoreTemplates(query: string): GitignoreTemplate[] {
    const needle = query.trim().toLowerCase();
    if (!needle) return [...GITIGNORE_TEMPLATES];
    return GITIGNORE_TEMPLATES.filter(
        (template) =>
            template.id.toLowerCase().includes(needle) ||
            template.label.toLowerCase().includes(needle) ||
            (template.aliases ?? []).some((alias) => alias.toLowerCase().includes(needle)),
    );
}

export function validateGitignoreOptions(partial: Partial<GitignoreOptions> = {}): GitignoreOptions {
    const merged: GitignoreOptions = {
        ...DEFAULT_GITIGNORE_OPTIONS,
        ...partial,
    };
    if (!Array.isArray(merged.templates)) {
        throw new Error('"templates" must be a list of template names.');
    }
    if (typeof merged.customPatterns !== "string") {
        throw new Error('"customPatterns" must be text.');
    }
    if (typeof merged.includeComments !== "boolean") {
        throw new Error('"includeComments" must be true or false.');
    }
    if (typeof merged.deduplicate !== "boolean") {
        throw new Error('"deduplicate" must be true or false.');
    }
    if (typeof merged.sortPatterns !== "boolean") {
        throw new Error('"sortPatterns" must be true or false.');
    }
    if (typeof merged.trailingNewline !== "boolean") {
        throw new Error('"trailingNewline" must be true or false.');
    }
    return merged;
}

function parseCustomLines(raw: string): string[] {
    return raw
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0);
}

function isRuleLine(line: string): boolean {
    return line.length > 0 && !line.startsWith("#");
}

/**
 * Generates a .gitignore file from selected templates and optional custom patterns.
 */
export function generateGitignore(partialOptions: Partial<GitignoreOptions> = {}): GitignoreResult {
    const options = validateGitignoreOptions(partialOptions);
    const templates = resolveGitignoreTemplates(options.templates);
    const customLines = parseCustomLines(options.customPatterns);

    if (templates.length === 0 && customLines.length === 0) {
        throw new Error("Select at least one template or add custom ignore patterns.");
    }

    const seenRules = new Set<string>();
    let duplicatesRemoved = 0;
    let ruleCount = 0;

    const filterLines = (lines: readonly string[]): string[] => {
        const kept: string[] = [];
        for (const line of lines) {
            if (!isRuleLine(line)) {
                if (options.includeComments) kept.push(line);
                continue;
            }
            if (options.deduplicate) {
                if (seenRules.has(line)) {
                    duplicatesRemoved += 1;
                    continue;
                }
                seenRules.add(line);
            }
            kept.push(line);
            ruleCount += 1;
        }
        if (options.sortPatterns) {
            const comments = kept.filter((line) => line.startsWith("#"));
            const rules = kept.filter((line) => !line.startsWith("#")).sort((a, b) => a.localeCompare(b));
            return [...comments, ...rules];
        }
        return kept;
    };

    const sections: string[] = [];

    if (!options.includeComments) {
        const combined: string[] = [];
        for (const template of templates) {
            combined.push(...filterLines(template.patterns));
        }
        combined.push(...filterLines(customLines));
        if (options.sortPatterns) {
            combined.sort((a, b) => a.localeCompare(b));
        }
        if (combined.length > 0) sections.push(combined.join("\n"));
    } else {
        for (const template of templates) {
            const lines = filterLines(template.patterns);
            if (lines.length === 0) continue;
            sections.push(`# === ${template.label} ===\n${lines.join("\n")}`);
        }
        const customKept = filterLines(customLines);
        if (customKept.length > 0) {
            sections.push(`# === Custom ===\n${customKept.join("\n")}`);
        }
    }

    const body = sections.join("\n\n");
    const content = options.trailingNewline && body ? `${body}\n` : body;

    return {
        content,
        templates,
        ruleCount,
        duplicatesRemoved,
    };
}

function parseBoolField(raw: string | undefined, fallback: boolean): boolean {
    if (raw === undefined || raw.trim() === "") return fallback;
    const normalized = raw.trim().toLowerCase();
    if (normalized === "true" || normalized === "1" || normalized === "yes") return true;
    if (normalized === "false" || normalized === "0" || normalized === "no") return false;
    throw new Error(`Boolean field value "${raw}" must be true or false.`);
}

export function parseGitignoreArgs(
    text: string,
    fields: Record<string, string> = {},
): GitignoreOptions {
    const templateSource = fields.templates?.trim() || text.trim();
    const templates = templateSource
        ? templateSource
              .split(/[\s,]+/)
              .map((token) => token.trim())
              .filter(Boolean)
        : [];
    const customPatterns = fields.custom ?? fields.customPatterns ?? "";
    if (templates.length === 0 && !customPatterns.trim()) {
        templates.push(...DEFAULT_GITIGNORE_OPTIONS.templates);
    }
    return validateGitignoreOptions({
        templates,
        customPatterns,
        includeComments: parseBoolField(fields.includeComments, DEFAULT_GITIGNORE_OPTIONS.includeComments),
        deduplicate: parseBoolField(fields.deduplicate, DEFAULT_GITIGNORE_OPTIONS.deduplicate),
        sortPatterns: parseBoolField(fields.sortPatterns, DEFAULT_GITIGNORE_OPTIONS.sortPatterns),
        trailingNewline: parseBoolField(fields.trailingNewline, DEFAULT_GITIGNORE_OPTIONS.trailingNewline),
    });
}
