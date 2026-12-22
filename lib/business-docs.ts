/**
 * DOM-free business document builders for FormTool and CalculatorTool: SWOT
 * analysis, privacy policy and mutual NDA drafts, and short-video safe zones.
 * Generated documents are starting drafts, not legal advice.
 */
import type { CalcResult } from "@/lib/finance-calc";

type Fields = Record<string, string>;

const items = (raw: string | undefined) =>
    (raw ?? "")
        .split(/\r?\n|;/)
        .map((s) => s.replace(/^[-*•\d.)\s]+/, "").trim())
        .filter(Boolean);

function required(fields: Fields, key: string, label: string): string {
    const v = (fields[key] ?? "").trim();
    if (!v) throw new Error(`Enter ${label}.`);
    return v;
}

export function swotAnalysis(fields: Fields): string {
    const title = (fields.title ?? "").trim() || "SWOT analysis";
    const q = { Strengths: items(fields.strengths), Weaknesses: items(fields.weaknesses), Opportunities: items(fields.opportunities), Threats: items(fields.threats) };
    if (Object.values(q).every((l) => !l.length)) throw new Error("Add at least one item to a quadrant (separate items with ;).");
    const out = [`# ${title}`, ""];
    for (const [name, list] of Object.entries(q)) out.push(`## ${name}`, ...(list.length ? list.map((i) => `- ${i}`) : ["- (none listed)"]), "");
    const [s, w, o, t] = [q.Strengths, q.Weaknesses, q.Opportunities, q.Threats];
    const pair = (a: string[], b: string[], verb: string) => (a.length && b.length ? `- ${verb} ${a[0].toLowerCase()} → ${b[0].toLowerCase()}` : null);
    const tows = [
        ["SO (use strengths to seize opportunities)", pair(s, o, "Use")],
        ["ST (use strengths to counter threats)", pair(s, t, "Use")],
        ["WO (fix weaknesses by using opportunities)", pair(o, w, "Use")],
        ["WT (minimise weaknesses and avoid threats)", pair(w, t, "Reduce")],
    ].filter(([, line]) => line);
    if (tows.length) out.push("## TOWS strategy prompts", ...tows.flatMap(([h, line]) => [`**${h}**`, line as string]), "");
    out.push(`_Items: ${s.length} strengths, ${w.length} weaknesses, ${o.length} opportunities, ${t.length} threats._`);
    return out.join("\n");
}

export function privacyPolicy(fields: Fields): string {
    const company = required(fields, "company", "your company or site name");
    const site = required(fields, "website", "your website URL");
    const email = required(fields, "email", "a contact email");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error("The contact email does not look valid.");
    const data = items(fields.data).length ? items(fields.data) : ["Contact details you give us, such as name and email address", "Usage data such as pages visited and device information"];
    const parties = items(fields.thirdParties);
    const date = (fields.date ?? "").trim() || new Date().toISOString().slice(0, 10);
    const region = fields.region || "global";
    const out = [
        `# Privacy Policy for ${company}`,
        "",
        `_Last updated: ${date}_`,
        "",
        `This Privacy Policy explains how ${company} ("we", "us") collects, uses and protects information when you use ${site}.`,
        "",
        "## Information we collect",
        ...data.map((d) => `- ${d}`),
        "",
        "## How we use information",
        "- To provide, maintain and improve our services",
        "- To respond to your requests and support questions",
        "- To keep our services secure and prevent abuse",
        "- To meet legal obligations",
        "",
        "## Cookies",
        fields.cookies === "no" ? "We do not use cookies except where strictly necessary for the site to work." : "We use cookies and similar technologies to remember preferences and understand how the site is used. You can control cookies in your browser settings.",
        "",
        "## Sharing",
        parties.length ? `We share information with service providers that help us run our services: ${parties.join(", ")}. They may only use it to provide services to us.` : "We do not sell your personal information. We share it only with service providers that help us run our services, or when the law requires it.",
        "",
        "## Data retention",
        "We keep personal information only as long as needed for the purposes above or as required by law, then delete or anonymise it.",
        "",
        "## Your rights",
        "Depending on where you live, you may have the right to access, correct, delete or export your information, and to object to or restrict certain processing.",
    ];
    if (region === "eu" || region === "global") out.push("", "### EU and UK (GDPR)", "We process personal data on the basis of consent, contract, legal obligation or legitimate interests. You may lodge a complaint with your local data protection authority.");
    if (region === "us" || region === "global") out.push("", "### California (CCPA/CPRA)", "California residents may request to know, delete or correct personal information and to opt out of its sale or sharing. We do not sell personal information.");
    out.push("", "## Children", "Our services are not directed to children under 13 (or 16 in the EU), and we do not knowingly collect their information.", "", "## Changes", "We may update this policy. We will post the new version on this page and update the date above.", "", "## Contact", `Questions about this policy? Email ${email}.`, "", "---", "_This template is a starting point, not legal advice. Have it reviewed for your situation._");
    return out.join("\n");
}

export function ndaDocument(fields: Fields): string {
    const a = required(fields, "partyA", "the first party's name");
    const b = required(fields, "partyB", "the second party's name");
    const purpose = (fields.purpose ?? "").trim() || "evaluating a possible business relationship";
    const years = Number((fields.years ?? "").trim() || 2);
    if (!Number.isInteger(years) || years < 1 || years > 20) throw new Error("Confidentiality period must be 1 to 20 years.");
    const law = (fields.law ?? "").trim() || "the State of Delaware, USA";
    const date = (fields.date ?? "").trim() || new Date().toISOString().slice(0, 10);
    const mutual = fields.type !== "one-way";
    const discloser = mutual ? "either party" : a;
    const recipient = mutual ? "the receiving party" : b;
    return [
        `# ${mutual ? "Mutual " : ""}Non-Disclosure Agreement`,
        "",
        `This Agreement is made on ${date} between **${a}** and **${b}** (each a "Party").`,
        "",
        "## 1. Purpose",
        `The Parties wish to share information for the purpose of ${purpose} (the "Purpose").`,
        "",
        "## 2. Confidential Information",
        `"Confidential Information" means any non-public information disclosed by ${discloser} in any form, including business, technical, financial and customer information, that is marked confidential or would reasonably be understood to be confidential.`,
        "",
        "## 3. Obligations",
        `${recipient[0].toUpperCase()}${recipient.slice(1)} will: (a) use Confidential Information only for the Purpose; (b) not disclose it to anyone except employees and advisers who need to know it and are bound by similar duties; and (c) protect it with at least reasonable care.`,
        "",
        "## 4. Exclusions",
        "These obligations do not apply to information that is or becomes public through no fault of the recipient, was already known to the recipient, is independently developed, or is lawfully received from a third party. Disclosure required by law is allowed with prompt notice where permitted.",
        "",
        "## 5. Term",
        `This Agreement lasts for ${years} year${years === 1 ? "" : "s"} from the date above. Duties for trade secrets continue for as long as they remain trade secrets.`,
        "",
        "## 6. Return of information",
        "On request, the recipient will return or destroy Confidential Information and confirm this in writing.",
        "",
        "## 7. No licence or obligation",
        "No rights or licences are granted except as stated. Neither Party is obliged to enter into any further agreement.",
        "",
        "## 8. Remedies",
        "Unauthorised disclosure may cause irreparable harm, so the disclosing Party may seek injunctive relief in addition to other remedies.",
        "",
        "## 9. Governing law",
        `This Agreement is governed by the laws of ${law}.`,
        "",
        "## Signatures",
        "",
        `**${a}**  `,
        "Name: ______________________  Title: ______________  Date: __________",
        "",
        `**${b}**  `,
        "Name: ______________________  Title: ______________  Date: __________",
        "",
        "---",
        "_This template is a starting point, not legal advice. Have it reviewed before signing._",
    ].join("\n");
}

/** Safe-zone margins as fractions of a 1080 × 1920 frame. */
const SAFE_ZONES: Record<string, { name: string; top: number; bottom: number; left: number; right: number }> = {
    tiktok: { name: "TikTok", top: 150, bottom: 400, left: 60, right: 140 },
    reels: { name: "Instagram Reels", top: 220, bottom: 420, left: 60, right: 120 },
    shorts: { name: "YouTube Shorts", top: 140, bottom: 380, left: 60, right: 140 },
    snapchat: { name: "Snapchat Spotlight", top: 150, bottom: 340, left: 60, right: 60 },
    facebook: { name: "Facebook Reels", top: 270, bottom: 380, left: 60, right: 120 },
};

export function shortVideoSafeZones(fields: Fields): CalcResult {
    try {
        const zone = SAFE_ZONES[fields.platform || "tiktok"];
        if (!zone) throw new Error("Choose a platform.");
        const w = Number((fields.width ?? "").trim() || 1080);
        const h = Number((fields.height ?? "").trim() || 1920);
        if (!Number.isFinite(w) || !Number.isFinite(h) || w < 100 || h < 100) throw new Error("Width and height must be at least 100 pixels.");
        const sx = w / 1080;
        const sy = h / 1920;
        const top = Math.round(zone.top * sy);
        const bottom = Math.round(zone.bottom * sy);
        const left = Math.round(zone.left * sx);
        const right = Math.round(zone.right * sx);
        const safeW = w - left - right;
        const safeH = h - top - bottom;
        const ratio = w / h;
        return {
            ok: true,
            rows: [
                { label: "Safe area", value: `${safeW} × ${safeH} px`, primary: true },
                { label: "Safe area position", value: `x ${left}, y ${top}` },
                { label: "Keep clear: top", value: `${top} px (status bar, tabs)` },
                { label: "Keep clear: bottom", value: `${bottom} px (caption, music, buttons)` },
                { label: "Keep clear: left", value: `${left} px` },
                { label: "Keep clear: right", value: `${right} px (like, comment, share)` },
                { label: "CSS overlay", value: `inset: ${top}px ${right}px ${bottom}px ${left}px;` },
                { label: "Frame aspect ratio", value: Math.abs(ratio - 9 / 16) < 0.01 ? "9:16 (correct for short video)" : `${ratio.toFixed(3)} (short video expects 9:16)` },
            ],
            note: `${zone.name} margins are typical values scaled from a 1080 × 1920 frame; apps change their overlays, so leave extra room for key text.`,
        };
    } catch (error) {
        return { ok: false, error: (error as Error).message };
    }
}
