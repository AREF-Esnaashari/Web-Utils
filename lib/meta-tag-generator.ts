export interface MetaTags { title: string; description: string; url: string; image: string; }
const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
function checkedUrl(value: string, label: string): string {
    if (!value.trim()) return "";
    let url: URL;
    try { url = new URL(value.trim()); } catch { throw new Error(`${label} must be an absolute HTTP or HTTPS URL.`); }
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) throw new Error(`${label} must be an absolute HTTP or HTTPS URL without credentials.`);
    return value.trim();
}
export function generateMetaTags(fields: MetaTags): string {
    const title = fields.title.trim();
    const description = fields.description.trim();
    if (!title) throw new Error("Enter a page title.");
    if (!description) throw new Error("Enter a page description.");
    const url = checkedUrl(fields.url, "Page URL");
    const image = checkedUrl(fields.image, "Image URL");
    const meta = (name: string, value: string, attribute = "name") => `<meta ${attribute}="${name}" content="${escapeHtml(value)}">`;
    const result = [`<title>${escapeHtml(title)}</title>`, meta("description", description), meta("og:title", title, "property"), meta("og:description", description, "property")];
    if (url) result.push(`<link rel="canonical" href="${escapeHtml(url)}">`, meta("og:url", url, "property"));
    if (image) result.push(meta("og:image", image, "property"));
    return result.join("\n");
}
