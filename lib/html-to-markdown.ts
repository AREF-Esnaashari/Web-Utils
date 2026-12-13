function blockQuote(text: string): string {
    return text.split("\n").map((line) => `> ${line}`).join("\n");
}

function unorderedList(lines: string[]): string {
    return lines.map((line) => `- ${line}`).join("\n");
}

function orderedList(lines: string[]): string {
    return lines.map((line, i) => `${i + 1}. ${line}`).join("\n");
}

function codeBlock(text: string): string {
    return `\n\`\`\`${text}\n\`\`\`\n`;
}

function inlineCode(text: string): string {
    return `\`${text}\``;
}

function image(text: string): string {
    return `![${text}]()`;
}

function heading(text: string, level: number): string {
    const chars = "#".repeat(Math.max(1, Math.min(6, level)));
    return `${chars} ${text}`;
}

function processInline(node: ChildNode | null): string {
    if (!node) return "";
    if (node instanceof Text) {
        return node.textContent ?? "";
    }
    const element = node as Element;
    if (element.nodeName === "EM" || element.nodeName === "I") return element.textContent ?? "";
    if (element.nodeName === "STRONG" || element.nodeName === "B") return element.textContent ?? "";
    if (element.nodeName === "A") {
        const href = element.getAttribute("href");
        const text = processInline(element.firstChild);
        return href ? `[${text}](${href})` : text;
    }
    if (element.nodeName === "CODE") return element.textContent ?? "";
    return element.textContent ?? "";
}

function walk(node: ChildNode, depth: number = 0): string {
    if (node.nodeType === Node.TEXT_NODE) {
        return node.textContent ?? "";
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
        const element = node as Element;
        const tag = element.nodeName.toLowerCase();

        switch (tag) {
            case "h1":
                return heading(processInline(element), 1);
            case "h2":
                return heading(processInline(element), 2);
            case "h3":
                return heading(processInline(element), 3);
            case "h4":
                return heading(processInline(element), 4);
            case "h5":
                return heading(processInline(element), 5);
            case "h6":
                return heading(processInline(element), 6);
            case "p":
                return `\n${walk(element, depth + 1)}\n`;
            case "br":
                return "\n";
            case "hr":
                return "\n---\n";
            case "blockquote":
                return blockQuote(walk(element, depth + 1));
            case "ul": {
                const lines: string[] = [];
                for (const child of element.childNodes) {
                    if (child.nodeType === Node.ELEMENT_NODE && child.nodeName === "LI") {
                        lines.push(walk(child, depth + 1));
                    }
                }
                return unorderedList(lines);
            }
            case "ol": {
                const lines: string[] = [];
                for (const child of element.childNodes) {
                    if (child.nodeType === Node.ELEMENT_NODE && child.nodeName === "LI") {
                        lines.push(walk(child, depth + 1));
                    }
                }
                return orderedList(lines);
            }
            case "li": {
                const text = walk(element, depth + 1);
                return `- ${text}`;
            }
            case "pre": {
                const code: string[] = [];
                for (const child of element.childNodes) {
                    if (child.nodeType === Node.TEXT_NODE) {
                        code.push(child.textContent ?? "");
                    }
                }
                return codeBlock(code.join(""));
            }
            case "code": {
                const text = element.textContent ?? "";
                return inlineCode(text);
            }
            case "a": {
                const href = element.getAttribute("href");
                const text = walk(element, depth + 1);
                return href ? `[${text}](${href})` : text;
            }
            case "img": {
                const alt = element.getAttribute("alt") ?? "";
                const src = element.getAttribute("src") ?? "";
                return src ? `![${alt}](${src})` : image(alt);
            }
            case "strong":
            case "b":
                return `**${walk(element, depth + 1)}**`;
            case "em":
            case "i":
                return `*${walk(element, depth + 1)}*`;
            case "div":
            case "span":
                return walk(element, depth + 1);
            default:
                return walk(element, depth + 1);
        }
    }

    return "";
}

export function htmlToMarkdown(html: string): string {
    if (!html || typeof html !== "string") return "";

    const doc = new DOMParser().parseFromString(html, "text/html");
    const body = doc.querySelector("body") || doc.documentElement;

    if (body.querySelector("parsererror")) return "";

    let result = walk(body as unknown as ChildNode);

    result = result.replace(/^\n/, "").replace(/\n$/, "");

    result = result.replace(/\n{3,}/g, "\n\n");

    return result;
}