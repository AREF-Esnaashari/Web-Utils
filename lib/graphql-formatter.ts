export const MAX_GRAPHQL_LENGTH = 500_000;
export const MIN_GRAPHQL_PRINT_WIDTH = 40;
export const MAX_GRAPHQL_PRINT_WIDTH = 200;

export const GRAPHQL_MODES = ["format", "minify"] as const;
export const GRAPHQL_INDENTS = ["2", "4", "tab"] as const;
export const GRAPHQL_PRINT_WIDTHS = [60, 80, 100, 120] as const;

export type GraphqlFormatMode = (typeof GRAPHQL_MODES)[number];
export type GraphqlIndentOption = (typeof GRAPHQL_INDENTS)[number];

export interface GraphqlFormatOptions {
    mode: GraphqlFormatMode;
    indent: GraphqlIndentOption;
    printWidth: number;
}

export const DEFAULT_GRAPHQL_OPTIONS: GraphqlFormatOptions = {
    mode: "format",
    indent: "2",
    printWidth: 80,
};

export interface GraphqlSample {
    id: "query" | "mutation" | "schema";
    label: string;
    source: string;
}

export const GRAPHQL_SAMPLES: readonly GraphqlSample[] = [
    {
        id: "query",
        label: "Query",
        source: 'query GetUserOrders($userId:ID!,$limit:Int=10,$withAudit:Boolean=false){user(id:$userId){id displayName:name role @include(if:$withAudit){...AuditFields}orders(limit:$limit){edges{node{id total status}}}}} fragment AuditFields on User{createdAt updatedAt}',
    },
    {
        id: "mutation",
        label: "Mutation",
        source: 'mutation UpdateProfile($input:UpdateProfileInput!){updateProfile(input:$input){...on UserProfile{id name updatedAt}...on ValidationError{field message}}}',
    },
    {
        id: "schema",
        label: "Schema (SDL)",
        source: '"""ISO-8601 timestamp""" scalar DateTime enum Role{ADMIN MEMBER GUEST} interface Node{id:ID!} type User implements Node{id:ID! name:String! role:Role! createdAt:DateTime!} input CreateUserInput{name:String! role:Role=MEMBER} type Query{user(id:ID!):User}',
    },
];

export interface GraphqlDocumentStats {
    inputChars: number;
    outputChars: number;
    lines: number;
    operations: number;
    definitions: number;
}

export interface GraphqlFormatResult {
    output: string;
    stats: GraphqlDocumentStats;
}

/** Validate and normalize raw GraphQL source before parsing. */
export function validateGraphqlInput(source: string): string {
    if (typeof source !== "string") {
        throw new Error("GraphQL input must be text.");
    }
    const normalized = source.replace(/\r\n?/g, "\n");
    if (!normalized.trim()) {
        throw new Error("Paste a GraphQL query, mutation, fragment, or schema to format.");
    }
    if (normalized.length > MAX_GRAPHQL_LENGTH) {
        throw new Error(
            `GraphQL input exceeds ${MAX_GRAPHQL_LENGTH.toLocaleString("en-US")} characters (${normalized.length.toLocaleString("en-US")} characters).`,
        );
    }
    return normalized;
}

/** Validate formatting options and normalize defaults. */
export function validateGraphqlOptions(partial: Partial<GraphqlFormatOptions> = {}): GraphqlFormatOptions {
    const merged: GraphqlFormatOptions = { ...DEFAULT_GRAPHQL_OPTIONS, ...partial };
    if (!GRAPHQL_MODES.includes(merged.mode)) {
        throw new Error(`Unsupported mode "${merged.mode}". Choose format or minify.`);
    }
    if (!GRAPHQL_INDENTS.includes(merged.indent)) {
        throw new Error(`Unsupported indent "${merged.indent}". Choose 2, 4, or tab.`);
    }
    if (!Number.isFinite(merged.printWidth)) {
        throw new Error("Line width must be a finite number.");
    }
    const printWidth = Math.round(merged.printWidth);
    if (printWidth < MIN_GRAPHQL_PRINT_WIDTH || printWidth > MAX_GRAPHQL_PRINT_WIDTH) {
        throw new Error(`Line width must be between ${MIN_GRAPHQL_PRINT_WIDTH} and ${MAX_GRAPHQL_PRINT_WIDTH}.`);
    }
    return { ...merged, printWidth };
}

function isWordChar(ch: string | undefined): boolean {
    return ch !== undefined && /[A-Za-z0-9_]/.test(ch);
}

/**
 * Minify validated GraphQL source into a compact single-line form.
 * Preserves regular strings, block strings (triple quotes), and token boundaries
 * while stripping `#` comments, redundant commas, and extra whitespace.
 */
export function minifyGraphql(source: string): string {
    const out: string[] = [];
    let i = 0;
    let sawWhitespace = false;
    let lastSigChar: string | undefined;
    let trailingDots = 0;

    const flushSpaceIfNeeded = (nextChar: string) => {
        if (!sawWhitespace) return;
        sawWhitespace = false;
        if (lastSigChar === undefined) return;
        if (
            (isWordChar(lastSigChar) && isWordChar(nextChar)) ||
            (trailingDots >= 3 && isWordChar(nextChar))
        ) {
            out.push(" ");
        }
    };

    const pushTokenChar = (ch: string) => {
        out.push(ch);
        lastSigChar = ch;
        trailingDots = ch === "." ? trailingDots + 1 : 0;
    };

    while (i < source.length) {
        const ch = source[i];

        // Triple-quoted block string (preserving verbatim contents)
        if (source.startsWith('"""', i)) {
            flushSpaceIfNeeded('"');
            const start = i;
            i += 3;
            while (i < source.length) {
                if (source[i] === "\\" && source.startsWith('"""', i + 1)) {
                    i += 4;
                    continue;
                }
                if (source.startsWith('"""', i)) {
                    i += 3;
                    break;
                }
                i += 1;
            }
            out.push(source.slice(start, i));
            lastSigChar = '"';
            trailingDots = 0;
            continue;
        }

        // Regular double-quoted string
        if (ch === '"') {
            flushSpaceIfNeeded('"');
            const start = i;
            i += 1;
            while (i < source.length) {
                if (source[i] === "\\") {
                    i += 2;
                    continue;
                }
                if (source[i] === '"') {
                    i += 1;
                    break;
                }
                i += 1;
            }
            out.push(source.slice(start, i));
            lastSigChar = '"';
            trailingDots = 0;
            continue;
        }

        // Line comment outside strings
        if (ch === "#") {
            while (i < source.length && source[i] !== "\n") {
                i += 1;
            }
            sawWhitespace = true;
            continue;
        }

        // Ignored whitespace & optional GraphQL commas
        if (ch === " " || ch === "\t" || ch === "\n" || ch === "\r" || ch === ",") {
            sawWhitespace = true;
            i += 1;
            continue;
        }

        flushSpaceIfNeeded(ch);
        pushTokenChar(ch);
        i += 1;
    }

    return out.join("");
}

/** Count GraphQL operations and SDL definitions while ignoring strings and comments. */
export function summarizeGraphql(source: string): { operations: number; definitions: number } {
    let operations = 0;
    let definitions = 0;
    let i = 0;
    let depth = 0;

    const OPERATION_KEYWORDS = new Set(["query", "mutation", "subscription"]);
    const DEFINITION_KEYWORDS = new Set([
        "fragment",
        "type",
        "interface",
        "input",
        "enum",
        "union",
        "scalar",
        "schema",
        "directive",
    ]);

    while (i < source.length) {
        const ch = source[i];

        if (source.startsWith('"""', i)) {
            i += 3;
            while (i < source.length) {
                if (source[i] === "\\" && source.startsWith('"""', i + 1)) {
                    i += 4;
                    continue;
                }
                if (source.startsWith('"""', i)) {
                    i += 3;
                    break;
                }
                i += 1;
            }
            continue;
        }

        if (ch === '"') {
            i += 1;
            while (i < source.length) {
                if (source[i] === "\\") {
                    i += 2;
                    continue;
                }
                if (source[i] === '"') {
                    i += 1;
                    break;
                }
                i += 1;
            }
            continue;
        }

        if (ch === "#") {
            while (i < source.length && source[i] !== "\n") i += 1;
            continue;
        }

        if (ch === "{") {
            if (depth === 0 && operations === 0 && definitions === 0) {
                // Shorthand anonymous query `{ field }`
                operations += 1;
            }
            depth += 1;
            i += 1;
            continue;
        }

        if (ch === "}") {
            depth = Math.max(0, depth - 1);
            i += 1;
            continue;
        }

        if (depth === 0 && /[A-Za-z_]/.test(ch)) {
            const start = i;
            while (i < source.length && /[A-Za-z0-9_]/.test(source[i])) i += 1;
            const word = source.slice(start, i);
            if (OPERATION_KEYWORDS.has(word)) operations += 1;
            else if (DEFINITION_KEYWORDS.has(word)) definitions += 1;
            continue;
        }

        i += 1;
    }

    return { operations, definitions };
}

/** Extract line and column context from Prettier GraphQL syntax errors. */
export function extractGraphqlSyntaxError(caught: unknown): string {
    if (caught && typeof caught === "object") {
        const err = caught as {
            message?: unknown;
            loc?: { start?: { line?: number; column?: number } };
        };
        const rawMessage = typeof err.message === "string" ? err.message : "Invalid GraphQL syntax.";
        const firstLine = rawMessage.split("\n")[0]?.replace(/\s*\(\d+:\d+\)\s*$/, "").trim();
        const line = err.loc?.start?.line;
        const column = err.loc?.start?.column;
        if (typeof line === "number" && typeof column === "number") {
            return `GraphQL syntax error at line ${line}, column ${column}: ${firstLine || "Unexpected token."}`;
        }
        return firstLine || "Invalid GraphQL syntax.";
    }
    return "Invalid GraphQL syntax.";
}

async function loadPrettierGraphql() {
    const [prettier, graphqlPlugin] = await Promise.all([
        import("prettier/standalone"),
        import("prettier/plugins/graphql"),
    ]);
    return { prettier, graphqlPlugin };
}

/** Format or minify validated GraphQL operations, fragments, and SDL schemas. */
export async function formatGraphql(
    source: string,
    partialOptions: Partial<GraphqlFormatOptions> = {},
): Promise<GraphqlFormatResult> {
    const normalized = validateGraphqlInput(source);
    const options = validateGraphqlOptions(partialOptions);

    const { prettier, graphqlPlugin } = await loadPrettierGraphql();

    let formatted: string;
    try {
        formatted = await prettier.format(normalized, {
            parser: "graphql",
            plugins: [graphqlPlugin],
            tabWidth: options.indent === "tab" ? 2 : Number(options.indent),
            useTabs: options.indent === "tab",
            printWidth: options.printWidth,
        });
    } catch (caught) {
        throw new Error(extractGraphqlSyntaxError(caught));
    }

    const output = options.mode === "minify" ? minifyGraphql(formatted) : formatted;
    const summary = summarizeGraphql(output);

    return {
        output,
        stats: {
            inputChars: normalized.length,
            outputChars: output.length,
            lines: output.length === 0 ? 0 : output.replace(/\n$/, "").split("\n").length,
            operations: summary.operations,
            definitions: summary.definitions,
        },
    };
}

/** Parse catalog-ops fields into validated GraphqlFormatOptions. */
export function parseGraphqlOptionsFromFields(fields: Record<string, string>): GraphqlFormatOptions {
    const partial: Partial<GraphqlFormatOptions> = {};
    if (fields.mode && GRAPHQL_MODES.includes(fields.mode as GraphqlFormatMode)) {
        partial.mode = fields.mode as GraphqlFormatMode;
    }
    if (fields.indent && GRAPHQL_INDENTS.includes(fields.indent as GraphqlIndentOption)) {
        partial.indent = fields.indent as GraphqlIndentOption;
    }
    if (fields.printWidth) {
        partial.printWidth = Number(fields.printWidth);
    }
    return validateGraphqlOptions(partial);
}
