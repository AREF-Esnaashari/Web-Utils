// Convert HTML to Markdown without a DOM, so the same code runs in the
// browser and in Node (unit tests, workers) where DOMParser is undefined.
// A small forgiving parser builds a tree; malformed markup yields a
// best-effort conversion instead of throwing.

type TextNode = { type: "text"; text: string };
type ElementNode = {
    type: "element";
    tag: string;
    attrs: Record<string, string>;
    children: HtmlNode[];
};
type HtmlNode = TextNode | ElementNode;

const VOID_TAGS = new Set([
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
]);

const SKIP_TAGS = new Set(["script", "style", "head", "title", "meta", "link", "noscript", "template"]);

const TOKEN_PATTERN =
    /<!\[CDATA\[[\s\S]*?\]\]>|<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!(?:"[^"]*"|'[^']*'|[^'">])*>|<(?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+|</g;

const NAMED_ENTITIES: Record<string, string> = {
    amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
    copy: "©", reg: "®", trade: "™", hellip: "…", mdash: "—", ndash: "–",
    lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”",
};

function decodeEntities(text: string): string {
    return text.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (match, entity: string) => {
        if (entity.startsWith("#x") || entity.startsWith("#X")) {
            const code = parseInt(entity.slice(2), 16);
            return Number.isFinite(code) ? String.fromCodePoint(code) : match;
        }
        if (entity.startsWith("#")) {
            const code = parseInt(entity.slice(1), 10);
            return Number.isFinite(code) ? String.fromCodePoint(code) : match;
        }
        return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
    });
}

function parseAttrs(source: string): Record<string, string> {
    const attrs: Record<string, string> = {};
    const attrPattern = /([a-zA-Z-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'`>]+)))?/g;
    let match: RegExpExecArray | null;
    while ((match = attrPattern.exec(source)) !== null) {
        const name = match[1].toLowerCase();
        if (!name || name === "/") continue;
        attrs[name] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? "");
    }
    return attrs;
}

function parseHtml(html: string): ElementNode {
    const root: ElementNode = { type: "element", tag: "#root", attrs: {}, children: [] };
    const stack: ElementNode[] = [root];
    const top = () => stack[stack.length - 1];

    for (const token of html.match(TOKEN_PATTERN) ?? []) {
        if (token.startsWith("<![CDATA[")) {
            top().children.push({ type: "text", text: token.slice(9, -3) });
            continue;
        }
        if (token.startsWith("<!--") || token.startsWith("<!") || token.startsWith("<?")) continue;

        if (token.startsWith("</")) {
            const name = token.slice(2).match(/^\s*([a-zA-Z][\w-]*)/)?.[1]?.toLowerCase();
            if (!name) continue;
            // Pop up to and including the matching open tag, if present;
            // stray closing tags are ignored.
            for (let i = stack.length - 1; i > 0; i--) {
                if (stack[i].tag === name) {
                    stack.length = i;
                    break;
                }
            }
            continue;
        }

        if (token.startsWith("<") && token.length > 1) {
            const tagMatch = token.match(/^<\s*([a-zA-Z][\w-]*)/);
            if (!tagMatch) {
                top().children.push({ type: "text", text: decodeEntities(token) });
                continue;
            }
            const tag = tagMatch[1].toLowerCase();
            // Implicitly close elements browsers close automatically.
            if (top().tag === "p" && /^(p|div|ul|ol|blockquote|pre|h[1-6]|table|hr)$/.test(tag)) stack.pop();
            if (top().tag === "li" && tag === "li") stack.pop();
            if (/^h[1-6]$/.test(top().tag) && /^h[1-6]$/.test(tag)) stack.pop();

            const element: ElementNode = {
                type: "element",
                tag,
                attrs: parseAttrs(token.slice(tagMatch[0].length)),
                children: [],
            };
            top().children.push(element);
            const selfClosing = token.endsWith("/>") || VOID_TAGS.has(tag);
            if (!selfClosing) stack.push(element);
            continue;
        }

        top().children.push({ type: "text", text: decodeEntities(token) });
    }
    return root;
}

function textContent(node: HtmlNode): string {
    if (node.type === "text") return node.text;
    if (SKIP_TAGS.has(node.tag)) return "";
    return node.children.map(textContent).join("");
}

function renderChildren(node: ElementNode): string {
    return node.children.map(renderNode).join("");
}

function renderList(node: ElementNode, ordered: boolean): string {
    const items = node.children.filter((child): child is ElementNode => child.type === "element" && child.tag === "li");
    const lines = items.map((item, index) => {
        const marker = ordered ? `${index + 1}. ` : "- ";
        const content = renderChildren(item).trim();
        const parts = content.split("\n");
        return parts.map((line, i) => (i === 0 ? `${marker}${line}` : `  ${line}`)).join("\n");
    });
    return `\n\n${lines.join("\n")}\n\n`;
}

function renderNode(node: HtmlNode): string {
    if (node.type === "text") return node.text;
    if (SKIP_TAGS.has(node.tag)) return "";

    switch (node.tag) {
        case "br":
            return "\n";
        case "hr":
            return "\n\n---\n\n";
        case "h1":
        case "h2":
        case "h3":
        case "h4":
        case "h5":
        case "h6": {
            const level = Number(node.tag[1]);
            return `\n\n${"#".repeat(level)} ${renderChildren(node).trim()}\n\n`;
        }
        case "p":
            return `\n\n${renderChildren(node)}\n\n`;
        case "pre": {
            const code = textContent(node).replace(/^\n+|\n+$/g, "");
            return `\n\n\`\`\`\n${code}\n\`\`\`\n\n`;
        }
        case "code":
            return `\`${textContent(node)}\``;
        case "blockquote": {
            const inner = renderChildren(node).trim();
            if (!inner) return "";
            return `\n\n${inner.split("\n").map((line) => `> ${line}`).join("\n")}\n\n`;
        }
        case "ul":
            return renderList(node, false);
        case "ol":
            return renderList(node, true);
        case "li":
            return `- ${renderChildren(node).trim()}`;
        case "a": {
            const text = renderChildren(node);
            const href = node.attrs.href;
            if (!href) return text;
            return `[${text || href}](${href})`;
        }
        case "img": {
            const alt = node.attrs.alt ?? "";
            const src = node.attrs.src ?? "";
            return src ? `![${alt}](${src})` : `![${alt}]()`;
        }
        case "strong":
        case "b": {
            const inner = renderChildren(node);
            return inner ? `**${inner}**` : "";
        }
        case "em":
        case "i": {
            const inner = renderChildren(node);
            return inner ? `*${inner}*` : "";
        }
        case "tr":
            return `${node.children.filter((child): child is ElementNode => child.type === "element").map((cell) => renderChildren(cell).trim()).join(" | ")}\n`;
        default:
            // div, span, section, body, html and unknown tags are transparent.
            return renderChildren(node);
    }
}

export function htmlToMarkdown(html: string): string {
    if (!html || typeof html !== "string") return "";

    const result = renderNode(parseHtml(html))
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();

    return result;
}
