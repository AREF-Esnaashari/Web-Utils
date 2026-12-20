// Writes the PR preview comment (marked <!-- pr-preview -->), only after a
// successful preview build. Used by preview-deploy.yml:
//   await require("./.github/scripts/preview-comment.js")({ github, context, number, state, sha })
// state is one of:
//   publishing  the build succeeded and is on gh-pages: delete the old comment
//               and post a fresh one at the bottom of the PR
//   live        GitHub Pages serves it: edit that comment in place
//   removed     the PR closed: edit the comment to say so

const MARKER = "<!-- pr-preview -->";

module.exports = async function previewComment({ github, context, number, state, sha = "" }) {
    const url = `https://dev.webutils.site/pr-${number}/`;
    const commit = sha ? ` (${sha.slice(0, 7)})` : "";
    const lines = {
        publishing: `**Preview:** ${url}\n\nBuilt from${commit || " the latest commit"}. Publishing now; the link works within a couple of minutes.`,
        live: `**Preview:** ${url}\n\nBuilt from${commit || " the latest commit"} and served by GitHub Pages next to staging. Updated on every push and removed when this PR closes.`,
        removed: "**Preview:** removed (PR closed).",
    };
    const body = `${MARKER}\n${lines[state]}`;
    const { owner, repo } = context.repo;
    // A run for an older commit must not overwrite the comment of a newer push.
    if (sha && state !== "removed") {
        const { data: pr } = await github.rest.pulls.get({ owner, repo, pull_number: number });
        if (pr.head.sha !== sha) return;
    }
    const comments = await github.paginate(github.rest.issues.listComments, { owner, repo, issue_number: number, per_page: 100 });
    const mine = comments.filter((c) => c.body?.includes(MARKER));
    // Each successful build gets a fresh comment at the bottom of the PR.
    if (state === "publishing") {
        for (const c of mine) await github.rest.issues.deleteComment({ owner, repo, comment_id: c.id });
        await github.rest.issues.createComment({ owner, repo, issue_number: number, body });
        return;
    }
    // live and removed edit the newest preview comment in place (and clear any stray older ones).
    const latest = mine.at(-1);
    for (const c of mine.slice(0, -1)) await github.rest.issues.deleteComment({ owner, repo, comment_id: c.id });
    if (latest) {
        if (latest.body !== body) await github.rest.issues.updateComment({ owner, repo, comment_id: latest.id, body });
    } else if (state === "live") {
        await github.rest.issues.createComment({ owner, repo, issue_number: number, body });
    }
};
