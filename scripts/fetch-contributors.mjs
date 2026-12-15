#!/usr/bin/env node
/**
 * Refreshes data/contributors.json from the GitHub API for the Contributors
 * page and README. Uses GITHUB_TOKEN or GH_TOKEN when set (higher rate limit).
 *
 *   node scripts/fetch-contributors.mjs
 *
 * The static export reads the committed JSON, so the site builds offline.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const REPO = "nishanth-kj/Web-Utils";
const API = "https://api.github.com";
const OUT = fileURLToPath(new URL("../data/contributors.json", import.meta.url));
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const headers = { Accept: "application/vnd.github+json", "User-Agent": "web-utils-contributors-script", ...(token ? { Authorization: `Bearer ${token}` } : {}) };

async function get(path, attempt = 0) {
    const response = await fetch(`${API}${path}`, { headers });
    // Statistics endpoints answer 202 while GitHub computes them.
    if (response.status === 202 && attempt < 6) {
        await new Promise((resolve) => setTimeout(resolve, 2000 * (attempt + 1)));
        return get(path, attempt + 1);
    }
    if (!response.ok) throw new Error(`GitHub ${response.status} for ${path}`);
    return { data: await response.json(), link: response.headers.get("link") ?? "" };
}

async function all(path) {
    const items = [];
    let next = `${path}${path.includes("?") ? "&" : "?"}per_page=100`;
    while (next) {
        const { data, link } = await get(next);
        items.push(...data);
        const match = /<https:\/\/api\.github\.com([^>]+)>;\s*rel="next"/.exec(link);
        next = match ? match[1] : "";
    }
    return items;
}

const isBot = (login, type) => type === "Bot" || /\[bot\]$|^dependabot|^github-actions/i.test(login);

const repo = (await get(`/repos/${REPO}`)).data;
const contributors = (await all(`/repos/${REPO}/contributors`)).filter((c) => !isBot(c.login, c.type));
const pulls = (await all(`/repos/${REPO}/pulls?state=closed`)).filter((pr) => pr.merged_at && pr.user && !isBot(pr.user.login, pr.user.type));
const closedIssues = (await get(`/search/issues?q=${encodeURIComponent(`repo:${REPO} is:issue is:closed reason:completed`)}&per_page=1`)).data.total_count;
const openIssues = (await get(`/search/issues?q=${encodeURIComponent(`repo:${REPO} is:issue is:open`)}&per_page=1`)).data.total_count;
const activity = (await get(`/repos/${REPO}/stats/commit_activity`)).data;

const people = new Map();
const person = (user) => {
    if (!people.has(user.login)) {
        people.set(user.login, { login: user.login, avatarUrl: user.avatar_url, profileUrl: user.html_url, commits: 0, mergedPrs: 0, firstMerged: null, lastMerged: null });
    }
    return people.get(user.login);
};
for (const c of contributors) person(c).commits = c.contributions;
for (const pr of pulls) {
    const entry = person(pr.user);
    entry.mergedPrs += 1;
    const day = pr.merged_at.slice(0, 10);
    if (!entry.firstMerged || day < entry.firstMerged) entry.firstMerged = day;
    if (!entry.lastMerged || day > entry.lastMerged) entry.lastMerged = day;
}

const output = {
    repo: REPO,
    generatedAt: new Date().toISOString(),
    stats: {
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        watchers: repo.subscribers_count,
        openIssues,
        closedIssues,
        mergedPrs: pulls.length,
    },
    contributors: [...people.values()].sort((a, b) => b.mergedPrs + b.commits - (a.mergedPrs + a.commits) || a.login.localeCompare(b.login)),
    weeklyCommits: Array.isArray(activity) ? activity.slice(-26).map((week) => ({ week: new Date(week.week * 1000).toISOString().slice(0, 10), commits: week.total })) : [],
};

// Serve avatars from this site so the page makes no third-party requests.
const AVATAR_DIR = fileURLToPath(new URL("../public/contributors/", import.meta.url));
await mkdir(AVATAR_DIR, { recursive: true });
for (const entry of output.contributors) {
    const url = new URL(entry.avatarUrl);
    url.searchParams.set("s", "96");
    const response = await fetch(url, { headers: { "User-Agent": headers["User-Agent"] } });
    if (!response.ok) throw new Error(`Avatar ${response.status} for ${entry.login}`);
    const type = response.headers.get("content-type") ?? "";
    const ext = type.includes("jpeg") ? "jpg" : type.includes("webp") ? "webp" : type.includes("gif") ? "gif" : "png";
    const file = `${entry.login.toLowerCase().replace(/[^a-z0-9-]/g, "")}.${ext}`;
    await writeFile(`${AVATAR_DIR}${file}`, Buffer.from(await response.arrayBuffer()));
    entry.avatar = `/contributors/${file}`;
    delete entry.avatarUrl;
}

await writeFile(OUT, `${JSON.stringify(output, null, 2)}\n`);

// Weekly commit graph as a self-contained SVG for the README.
const weeks = output.weeklyCommits;
const peak = Math.max(1, ...weeks.map((w) => w.commits));
const W = 720, H = 180, PAD = 28, barGap = 4;
const barW = weeks.length ? (W - PAD * 2 - barGap * (weeks.length - 1)) / weeks.length : 0;
const escapeXml = (text) => String(text).replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c]);
const bars = weeks
    .map((w, i) => {
        const h = Math.round(((H - PAD * 2) * w.commits) / peak);
        const x = PAD + i * (barW + barGap);
        return `<rect x="${x.toFixed(1)}" y="${H - PAD - h}" width="${barW.toFixed(1)}" height="${Math.max(h, 1)}" rx="2" fill="#0ea5e9"><title>Week of ${escapeXml(w.week)}: ${w.commits} commits</title></rect>`;
    })
    .join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Weekly commits to ${REPO}, last ${weeks.length} weeks">
<rect width="${W}" height="${H}" rx="12" fill="#0b1220"/>
<text x="${PAD}" y="20" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="13" font-weight="600">Weekly commits (last ${weeks.length} weeks, peak ${peak})</text>
<line x1="${PAD}" y1="${H - PAD}" x2="${W - PAD}" y2="${H - PAD}" stroke="#334155"/>
${bars}
<text x="${PAD}" y="${H - 8}" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="11">${escapeXml(weeks[0]?.week ?? "")}</text>
<text x="${W - PAD}" y="${H - 8}" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="11" text-anchor="end">${escapeXml(weeks[weeks.length - 1]?.week ?? "")}</text>
</svg>
`;
await writeFile(fileURLToPath(new URL("../public/contributors/activity.svg", import.meta.url)), svg);

// README sections between markers.
const completed = [];
for (let page = 1; page <= 10; page += 1) {
    const { data } = await get(`/search/issues?q=${encodeURIComponent(`repo:${REPO} is:issue is:closed reason:completed`)}&sort=created&order=asc&per_page=100&page=${page}`);
    completed.push(...data.items);
    if (data.items.length < 100) break;
}
const README = fileURLToPath(new URL("../README.md", import.meta.url));
const { readFile } = await import("node:fs/promises");
let readme = await readFile(README, "utf8");
const eol = readme.includes("\r\n") ? "\r\n" : "\n";
readme = readme.replace(/\r\n/g, "\n");
const day = output.generatedAt.slice(0, 10);
const cell = (text) => escapeXml(text).replace(/\|/g, "\\|");
const completedBlock = [
    `${completed.length} issues closed as completed (updated ${day}). [See all on GitHub](https://github.com/${REPO}/issues?q=is%3Aissue+is%3Aclosed+reason%3Acompleted).`,
    "",
    "<details>",
    "<summary>Show the list</summary>",
    "",
    "| Issue | Title | Closed |",
    "| :--- | :--- | :--- |",
    ...completed.map((issue) => `| [#${issue.number}](${issue.html_url}) | ${cell(issue.title)} | ${issue.closed_at.slice(0, 10)} |`),
    "",
    "</details>",
].join("\n");
const avatars = output.contributors
    .map((c) => `<a href="${c.profileUrl}" title="@${c.login}: ${c.commits} commits, ${c.mergedPrs} merged PRs"><img src="public${c.avatar}" width="64" height="64" alt="@${c.login}" /></a>`)
    .join("\n");
const table = ["| Contributor | Commits | Merged PRs |", "| :--- | ---: | ---: |", ...output.contributors.map((c) => `| [@${c.login}](${c.profileUrl}) | ${c.commits} | ${c.mergedPrs} |`)].join("\n");
const s = output.stats;
const contributorsBlock = [
    `<p align="center">`,
    avatars,
    `</p>`,
    "",
    table,
    "",
    `**${s.mergedPrs}** merged pull requests · **${s.closedIssues}** issues completed · **${s.openIssues}** open · ⭐ **${s.stars}** · 🍴 **${s.forks}** (updated ${day}). See them all on the [Contributors page](https://webutils.site/contributors).`,
    "",
    `<img src="public/contributors/activity.svg" alt="Weekly commits over the last ${weeks.length} weeks" width="720" />`,
].join("\n");
const fill = (text, name, body) => {
    const re = new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(<!-- ${name}:end -->)`);
    if (!re.test(text)) throw new Error(`README is missing the ${name} markers`);
    return text.replace(re, `$1\n${body}\n$2`);
};
readme = fill(fill(readme, "completed", completedBlock), "contributors", contributorsBlock);
await writeFile(README, readme.replace(/\n/g, eol));
console.log(`Updated README: ${completed.length} completed issues, ${output.contributors.length} contributors.`);
console.log(`Wrote ${OUT}: ${output.contributors.length} contributors, ${output.stats.mergedPrs} merged PRs, ${output.weeklyCommits.length} weeks of activity.`);
