#!/usr/bin/env node
/**
 * Refreshes data/contributors.json and the avatars in public/contributors/
 * from the GitHub API for the Contributors page. Uses GITHUB_TOKEN or GH_TOKEN when set (higher rate limit).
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

console.log(`Wrote ${OUT}: ${output.contributors.length} contributors, ${output.stats.mergedPrs} merged PRs, ${output.weeklyCommits.length} weeks of activity.`);
