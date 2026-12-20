// Writes the PR preview comment (marked <!-- pr-preview -->). Each new push
// ("building") deletes the old comment and posts a fresh one at the bottom of the
// PR; later states edit that comment in place. Used by preview-deploy.yml:
//   await require("./.github/scripts/preview-comment.js")({ github, context, number, state, sha, runUrl })
// state is one of: building, publishing, live, failed, removed.

const MARKER = "<!-- pr-preview -->";

module.exports = async function previewComment({ github, context, number, state, sha = "", runUrl = "" }) {
    const url = `https://dev.webutils.site/pr-${number}/`;
    const commit = sha ? ` (${sha.slice(0, 7)})` : "";
    const lines = {
        building: `**Preview:** ${url}\n\nBuilding${commit}… it updates in a few minutes (a new PR's link works once the first build is published).`,
        publishing: `**Preview:** ${url}\n\nBuilt from${commit || " the latest commit"}. Publishing now; the link works within a couple of minutes.`,
        live: `**Preview:** ${url}\n\nBuilt from${commit || " the latest commit"} and served by GitHub Pages next to staging. Updated on every push and removed when this PR closes.`,
        failed: `**Preview:** the build${commit} failed, so the preview was not updated.${runUrl ? ` [See the log](${runUrl}).` : ""}`,
        removed: "**Preview:** removed (PR closed).",
    };
    const body = `${MARKER}\n${lines[state]}`;
    const { owner, repo } = context.repo;
    // A run for an older commit must not overwrite the comment of a newer push
    // (for example its "building" status) with a stale link or result.
    if (sha && state !== "removed") {
        const { data: pr } = await github.rest.pulls.get({ owner, repo, pull_number: number });
        if (pr.head.sha !== sha) return;
    }
    const comments = await github.paginate(github.rest.issues.listComments, { owner, repo, issue_number: number, per_page: 100 });
    const mine = comments.filter((c) => c.body?.includes(MARKER));
    // A new push starts a fresh comment at the bottom of the PR: delete the old ones.
    if (state === "building") {
        for (const c of mine) await github.rest.issues.deleteComment({ owner, repo, comment_id: c.id });
        await github.rest.issues.createComment({ owner, repo, issue_number: number, body });
        return;
    }
    // Later states edit the newest preview comment in place (and clear any stray older ones).
    const latest = mine.at(-1);
    for (const c of mine.slice(0, -1)) await github.rest.issues.deleteComment({ owner, repo, comment_id: c.id });
    if (latest) {
        if (latest.body !== body) await github.rest.issues.updateComment({ owner, repo, comment_id: latest.id, body });
    } else if (state !== "removed") {
        await github.rest.issues.createComment({ owner, repo, issue_number: number, body });
    }
};

// The open pull request a PR Preview run belongs to, or undefined (a closed PR,
// or one that has moved on to a newer commit). workflow_run.pull_requests is
// empty for PRs from forks, so those are found by their head branch.
module.exports.findOpenPr = async function findOpenPr({ github, context }) {
    const run = context.payload.workflow_run;
    const { owner, repo } = context.repo;
    let number = run.pull_requests?.[0]?.number;
    if (!number) {
        const { data } = await github.rest.pulls.list({ owner, repo, state: "open", head: `${run.head_repository.owner.login}:${run.head_branch}` });
        number = data.find((pr) => pr.head.sha === run.head_sha)?.number;
    }
    if (!number) return undefined;
    const { data: pr } = await github.rest.pulls.get({ owner, repo, pull_number: number });
    return pr.state === "open" && pr.head.sha === run.head_sha ? number : undefined;
};
