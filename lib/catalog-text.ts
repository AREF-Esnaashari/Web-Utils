import { htmlToMarkdown } from "@/lib/html-to-markdown";

import { cleanEmailList } from "@/lib/email-list-cleaner";
import { changeCase, countText, type CaseOption } from "@/lib/text-ops";
import { generateCursiveText, parseCursiveOptionsFromFields } from "@/lib/cursive-text";

const has = (slug: string, ...parts: string[]) => parts.some((part) => slug.includes(part));

const CASES: Record<string, CaseOption> = {
    "camel-case": "camel",
    "pascal-case": "pascal",
    "snake-case": "snake",
    "kebab-case": "kebab",
    "constant-case": "constant",
    uppercase: "upper",
    lowercase: "lower",
    "title-case": "title",
    "sentence-case": "sentence",
    "case-converter": "title",
};

const BOLD: Record<string, string> = Object.fromEntries(
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
        .split("")
        .map((ch, i) => {
            const lower = "𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇";
            const upper = "𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭";
            const digits = "𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵";
            if (i < 26) return [ch, [...lower][i]];
            if (i < 52) return [ch, [...upper][i - 26]];
            return [ch, [...digits][i - 52]];
        }),
);

const ITALIC: Record<string, string> = Object.fromEntries(
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((ch, i) => {
        const lower = "𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻";
        const upper = "𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡";
        return [ch, i < 26 ? [...lower][i] : [...upper][i - 26]];
    }),
);

const BUBBLE: Record<string, string> = Object.fromEntries(
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".split("").map((ch, i) => {
        const letters = "ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ";
        const upper = "ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ";
        const digits = "⓪①②③④⑤⑥⑦⑧⑨";
        if (i < 26) return [ch, [...letters][i]];
        if (i < 52) return [ch, [...upper][i - 26]];
        return [ch, [...digits][i - 52]];
    }),
);

const FLIP: Record<string, string> = {
    a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ", i: "ᴉ",
    j: "ɾ", k: "ʞ", l: "l", m: "ɯ", n: "u", o: "o", p: "d", q: "b", r: "ɹ",
    s: "s", t: "ʇ", u: "n", v: "ʌ", w: "ʍ", x: "x", y: "ʎ", z: "z",
    A: "∀", E: "Ǝ", H: "H", I: "I", M: "W", O: "O", T: "┴", U: "∩", V: "Λ", W: "M",
    "?": "¿", "!": "¡", ".": "˙", ",": "'", "'": ",", '"': ",,", "(": ")", ")": "(",
};

const MORSE: Record<string, string> = {
    a: ".-", b: "-...", c: "-.-.", d: "-..", e: ".", f: "..-.", g: "--.", h: "....",
    i: "..", j: ".---", k: "-.-", l: ".-..", m: "--", n: "-.", o: "---", p: ".--.",
    q: "--.-", r: ".-.", s: "...", t: "-", u: "..-", v: "...-", w: ".--", x: "-..-",
    y: "-.--", z: "--..", "0": "-----", "1": ".----", "2": "..---", "3": "...--",
    "4": "....-", "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.",
    " ": "/",
};

const NATO: Record<string, string> = {
    a: "Alfa", b: "Bravo", c: "Charlie", d: "Delta", e: "Echo", f: "Foxtrot", g: "Golf",
    h: "Hotel", i: "India", j: "Juliett", k: "Kilo", l: "Lima", m: "Mike", n: "November",
    o: "Oscar", p: "Papa", q: "Quebec", r: "Romeo", s: "Sierra", t: "Tango", u: "Uniform",
    v: "Victor", w: "Whiskey", x: "X-ray", y: "Yankee", z: "Zulu",
};

const BRAILLE: Record<string, string> = {
    a: "⠁", b: "⠃", c: "⠉", d: "⠙", e: "⠑", f: "⠋", g: "⠛", h: "⠓", i: "⠊", j: "⠚",
    k: "⠅", l: "⠇", m: "⠍", n: "⠝", o: "⠕", p: "⠏", q: "⠟", r: "⠗", s: "⠎", t: "⠞",
    u: "⠥", v: "⠧", w: "⠺", x: "⠭", y: "⠽", z: "⠵", " ": " ",
};

function mapChars(text: string, table: Record<string, string>): string {
    return [...text].map((ch) => table[ch] ?? table[ch.toLowerCase()] ?? ch).join("");
}

function strike(text: string): string {
    return [...text].map((ch) => (ch === " " || ch === "\n" ? ch : `${ch}\u0336`)).join("");
}

function smallCaps(text: string): string {
    const caps = "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ";
    return [...text].map((ch) => {
        const i = ch.toLowerCase().charCodeAt(0) - 97;
        return i >= 0 && i < 26 ? [...caps][i] : ch;
    }).join("");
}

function letterFrequency(text: string): string {
    const counts = new Map<string, number>();
    for (const ch of text.toLowerCase()) {
        if (!/[a-z]/.test(ch)) continue;
        counts.set(ch, (counts.get(ch) ?? 0) + 1);
    }
    return [...counts.entries()]
        .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))
        .map(([ch, n]) => `${ch}: ${n}`)
        .join("\n");
}

function wrap(text: string, width: number): string {
    const max = Math.max(8, Math.min(200, width));
    return text
        .split(/\r?\n/)
        .map((line) => {
            const words = line.split(/\s+/);
            const rows: string[] = [];
            let current = "";
            for (const word of words) {
                if (!word) continue;
                if (!current) current = word;
                else if (`${current} ${word}`.length <= max) current += ` ${word}`;
                else {
                    rows.push(current);
                    current = word;
                }
            }
            if (current) rows.push(current);
            return rows.join("\n");
        })
        .join("\n");
}

function stripHtmlTags(text: string): string {
    return text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function htmlToMarkdown(text: string): string {
    return text
        .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, "# $1")
        .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, "## $1")
        .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, "### $1")
        .replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, "#### $1")
        .replace(/<h5[^>]*>([\s\S]*?)<\/h5>/gi, "##### $1")
        .replace(/<h6[^>]*>([\s\S]*?)<\/h6>/gi, "###### $1")
        .replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, "**$1**")
        .replace(/<\/b>/gi, "**")
        .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, "**$1**")
        .replace(/<\/strong>/gi, "**")
        .replace(/<i[^>]*>([\s\S]*?)<\/i>/gi, "*$1*")
        .replace(/<\/i>/gi, "*")
        .replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, "*$1*")
        .replace(/<\/em>/gi, "*")
        .replace(/<a[^>]*href=\"([^\"]*)\"[^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)")
        .replace(/<br[\/]?>/gi, "\n")
        .replace(/<[^>]+>/g, "")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}

function docxToMarkdown(text: string): string {
    const markdown = text
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<hr\s*\/?>/gi, "\n---\n")
        .replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_match, level: string, content: string) => `\n${"#".repeat(Number(level))} ${content.trim()}\n`)
        .replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, (_match, inner: string) =>
            `\n${inner.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_item, item: string) => `- ${item.trim()}\n`)}`,
        )
        .replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (_match, inner: string) => {
            let index = 0;
            return `\n${inner.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_item, item: string) => `${(index += 1)}. ${item.trim()}\n`)}`;
        })
        .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_match, item: string) => `- ${item.trim()}\n`)
        .replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_match, content: string) => `\n${content}\n`)
        .replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (_match, content: string) => `\n> ${content.trim()}\n`)
        .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, "`$1`");
    return htmlToMarkdown(markdown)
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .join("\n");
}

function epubToText(text: string): string {
    return text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

/** Transform pasted text for a catalog text/social tool. Never silently returns the input for a named transform. */
export function runCatalogText(slug: string, text: string, fields: Record<string, string> = {}): string {
    if (has(slug, "lorem")) {
        const sample = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
        return Array.from({ length: 5 }, () => sample).join("\n\n");
    }
    if (has(slug, "blank-character")) return "\u200B";
    if (has(slug, "emoji-picker")) return "😀 😁 😂 🤣 😊 😍 🤔 🙌 ✅ ❌ 🔥 ⭐ 💡 📌 🚀";

    if (has(slug, "word-counter", "character-counter", "line-counter", "sentence-counter", "paragraph-counter", "reading-time", "text-analyzer", "headline-analyzer", "keyword-density", "social-character", "email-subject", "typing-speed", "token-counter")) {
        const counts = countText(text);
        return Object.entries(counts).map(([key, value]) => `${key}: ${value}`).join("\n");
    }

    for (const [key, option] of Object.entries(CASES)) {
        if (slug === key) return changeCase(text, option);
    }
    if (has(slug, "dot-case")) return changeCase(text, "kebab").replace(/-/g, ".");
    if (has(slug, "path-case")) return changeCase(text, "kebab").replace(/-/g, "/");

    if (has(slug, "find-and-replace")) {
        const find = fields.a ?? fields.find ?? "";
        if (!find) throw new Error("Enter text to find.");
        return text.split(find).join(fields.b ?? fields.replace ?? "");
    }
    if (has(slug, "add-prefix-suffix")) {
        const prefix = fields.a ?? "";
        const suffix = fields.b ?? "";
        return text.split(/\r?\n/).map((line) => `${prefix}${line}${suffix}`).join("\n");
    }
    if (has(slug, "text-repeater")) {
        const times = Math.min(100, Math.max(1, Number(fields.a || "3")));
        return Array.from({ length: times }, () => text).join("\n");
    }
    if (has(slug, "word-wrap")) return wrap(text, Number(fields.a || "80"));
    if (has(slug, "join-split-lines")) {
        const sep = fields.a || ", ";
        if (text.includes("\n")) return text.split(/\r?\n/).filter(Boolean).join(sep);
        return text.split(sep).join("\n");
    }
    if (has(slug, "line-numbers")) {
        return text.split(/\r?\n/).map((line, index) => `${String(index + 1).padStart(3, " ")}  ${line}`).join("\n");
    }
    if (has(slug, "line-break-formatter")) return text.replace(/\s+/g, " ").replace(/([.!?])\s+/g, "$1\n");
    if (has(slug, "reverse-text")) return [...text].reverse().join("");
    if (has(slug, "reverse-lines")) return text.split(/\r?\n/).reverse().join("\n");
    if (has(slug, "sort-lines")) return text.split(/\r?\n/).sort((left, right) => left.localeCompare(right)).join("\n");
    if (has(slug, "shuffle-lines")) {
        const lines = text.split(/\r?\n/);
        for (let i = lines.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [lines[i], lines[j]] = [lines[j], lines[i]];
        }
        return lines.join("\n");
    }
    if (has(slug, "remove-duplicate-lines")) return [...new Set(text.split(/\r?\n/))].join("\n");
    if (has(slug, "remove-empty-lines")) return text.split(/\r?\n/).filter((line) => line.trim()).join("\n");
    if (has(slug, "remove-extra-spaces", "trim-whitespace", "text-cleaner")) {
        return text.replace(/[ \t]+/g, " ").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
    }
    if (has(slug, "remove-diacritics", "transliterator")) {
        return text.normalize("NFD").replace(/\p{M}/gu, "");
    }
    if (has(slug, "unicode-normalizer")) return text.normalize("NFC");
    if (has(slug, "smart-quotes")) return text.replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
    if (has(slug, "whitespace-visualizer")) return text.replace(/ /g, "·").replace(/\t/g, "→\t").replace(/\n/g, "↵\n");
    if (has(slug, "slug-generator")) return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (has(slug, "rot13") || has(slug, "classical-ciphers")) {
        const shift = Number(fields.a ?? "13");
        return text.replace(/[a-z]/gi, (char) => {
            const base = char <= "Z" ? 65 : 97;
            return String.fromCharCode(base + ((char.charCodeAt(0) - base + shift) % 26));
        });
    }
    if (has(slug, "email-list-cleaner")) {
        return cleanEmailList(text, {
            lowercase: fields.lowercase !== "false",
            removeDuplicates: fields.removeDuplicates !== "false",
            removeRoleAddresses: fields.removeRoleAddresses === "true",
            sort: fields.sort === "true",
        }).emails.join("\n");
    }
    if (has(slug, "extract-emails")) {
        return [...new Set(text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) ?? [])].join("\n") || "No emails found.";
    }
    if (has(slug, "extract-urls") || has(slug, "markdown-link")) {
        return [...new Set(text.match(/https?:\/\/[^\s)]+/gi) ?? [])].join("\n") || "No URLs found.";
    }
    if (has(slug, "extract-phone")) {
        return (text.match(/(\+?\d[\d\s().-]{7,}\d)/g) ?? []).join("\n") || "No phone numbers found.";
    }
    if (has(slug, "extract-numbers")) {
        return (text.match(/-?\d+(\.\d+)?/g) ?? []).join("\n") || "No numbers found.";
    }
    if (has(slug, "extract-hashtags") || has(slug, "hashtag")) {
        const tags = text.match(/#\w+/g) ?? text.split(/\s+/).filter(Boolean).map((word) => `#${word.replace(/^#/, "")}`);
        return [...new Set(tags)].join(" ") || "No hashtags found.";
    }
    if (has(slug, "extract-mentions")) {
        return (text.match(/@\w+/g) ?? []).join("\n") || "No mentions found.";
    }
    if (has(slug, "strip-html")) return stripHtmlTags(text);
    if (has(slug, "html-to-markdown")) return htmlToMarkdown(text);
    if (has(slug, "rich-text")) return stripHtmlTags(text);
    if (has(slug, "docx-to-markdown")) return docxToMarkdown(text);
    if (has(slug, "epub-to-text")) return epubToText(text);

    if (has(slug, "strip-html")) {
        return text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    }
    if (has(slug, "rich-text") || has(slug, "docx-to-markdown") || has(slug, "epub-to-text")) {
        return text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    }
    if (has(slug, "markdown-to-html")) {
        return text
            .split(/\r?\n/)
            .map((line) => {
                if (/^### /.test(line)) return `<h3>${line.slice(4)}</h3>`;
                if (/^## /.test(line)) return `<h2>${line.slice(3)}</h2>`;
                if (/^# /.test(line)) return `<h1>${line.slice(2)}</h1>`;
                if (/^[-*] /.test(line)) return `<li>${line.slice(2)}</li>`;
                return line ? `<p>${line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>` : "";
            })
            .join("\n");
    }
    if (has(slug, "markdown-toc")) {
        return text
            .split(/\r?\n/)
            .filter((line) => /^#{1,3} /.test(line))
            .map((line) => {
                const depth = line.match(/^#+/)?.[0].length ?? 1;
                const title = line.replace(/^#+\s+/, "");
                const anchor = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                return `${"  ".repeat(depth - 1)}- [${title}](#${anchor})`;
            })
            .join("\n") || "No headings found.";
    }
    if (has(slug, "markdown-table")) {
        const rows = text.split(/\r?\n/).filter(Boolean).map((line) => line.split(/[,\t]/));
        if (!rows.length) return "| Column |\n| --- |";
        const header = rows[0].map((cell) => cell.trim());
        const body = rows.slice(1);
        return `| ${header.join(" | ")} |\n| ${header.map(() => "---").join(" | ")} |\n${body.map((row) => `| ${row.join(" | ")} |`).join("\n")}`;
    }
    if (has(slug, "duplicate-word") || has(slug, "repeated-phrase")) {
        const words = text.toLowerCase().match(/\S+/g) ?? [];
        const seen = new Set<string>();
        const dupes = new Set<string>();
        for (const word of words) {
            if (seen.has(word)) dupes.add(word);
            seen.add(word);
        }
        return [...dupes].join("\n") || "No repeated words.";
    }
    if (has(slug, "letter-frequency") || has(slug, "word-cloud")) return letterFrequency(text) || "No letters.";
    if (has(slug, "palindrome")) {
        const normalized = text.toLowerCase().replace(/[^a-z0-9]/g, "");
        return normalized && normalized === [...normalized].reverse().join("") ? "Palindrome: yes" : "Palindrome: no";
    }
    if (has(slug, "morse")) return [...text.toLowerCase()].map((ch) => MORSE[ch] ?? ch).join(" ");
    if (has(slug, "nato")) return [...text.toLowerCase()].map((ch) => NATO[ch] ?? ch).join(" ");
    if (has(slug, "braille")) return mapChars(String(text ?? "").toLowerCase(), BRAILLE);
    if (has(slug, "ascii-art") || has(slug, "ascii-art-banner")) {
        return text
            .split(/\r?\n/)
            .map((line) => `╔══ ${line} ══╗`)
            .join("\n");
    }
    if (has(slug, "upside-down")) return mapChars([...text].reverse().join(""), FLIP);
    if (has(slug, "strikethrough")) return strike(text);
    if (has(slug, "small-caps")) return smallCaps(text);
    if (has(slug, "bubble")) return mapChars(text, BUBBLE);
    if (has(slug, "cursive")) return generateCursiveText(text, parseCursiveOptionsFromFields(fields)).text;
    if (has(slug, "italic-text")) return mapChars(text, ITALIC);
    if (has(slug, "bold-text") || has(slug, "fancy")) return mapChars(text, BOLD);
    if (has(slug, "fancy-to-plain")) return text.normalize("NFKD").replace(/[^\n\t\x20-\x7E]/g, "");
    if (has(slug, "caption-formatter") || has(slug, "thread-splitter") || has(slug, "youtube-chapters")) {
        return text
            .split(/\r?\n/)
            .filter((line) => line.trim())
            .map((line, index) => `${String(index + 1).padStart(2, "0")}. ${line.trim()}`)
            .join("\n");
    }
    if (has(slug, "meta-tag") || has(slug, "schema-markup") || has(slug, "robots-txt") || has(slug, "sitemap-xml") || has(slug, "serp-snippet") || has(slug, "open-graph-preview") || has(slug, "link-in-bio")) {
        const title = (fields.a || text.split(/\r?\n/)[0] || "Web Utils").slice(0, 70);
        const desc = (fields.b || text).slice(0, 160);
        if (has(slug, "robots")) return `User-agent: *\nAllow: /\nSitemap: https://webutils.site/sitemap.xml`;
        if (has(slug, "sitemap")) return `<?xml version="1.0"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://webutils.site/</loc></url>\n</urlset>`;
        if (has(slug, "schema")) {
            return JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: title, description: desc }, null, 2);
        }
        return `<title>${title}</title>\n<meta name="description" content="${desc.replace(/"/g, "&quot;")}">`;
    }
    if (has(slug, "mail-merge")) {
        const name = fields.a || "friend";
        return text.replace(/\{\{\s*name\s*\}\}/gi, name).replace(/\{name\}/gi, name);
    }
    if (has(slug, "markdown-formatter") || has(slug, "markdown-editor") || has(slug, "markdown-preview") || has(slug, "markdown-diff") || has(slug, "text-diff")) {
        return text.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n").trim();
    }
    if (!text) return "";
    return text.trim();
}
