import { GitMerge, GitCommitHorizontal, GitFork, CircleCheck, CircleDot, Star } from "lucide-react";
import Footer from "@/components/common/Footer";
import data from "@/data/contributors.json";
import { GITHUB_REPO_URL } from "@/lib/constants/github";

interface Contributor {
    login: string;
    avatar: string;
    profileUrl: string;
    commits: number;
    mergedPrs: number;
    firstMerged: string | null;
    lastMerged: string | null;
}

const contributors = data.contributors as Contributor[];
const weeks = data.weeklyCommits;
const updated = new Date(data.generatedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
const formatDay = (day: string) => new Date(`${day}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

function Stat({ icon: Icon, label, value, href }: { icon: typeof Star; label: string; value: number; href: string }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="rounded-xl border bg-card p-4 transition-colors hover:bg-muted/50">
            <Icon className="size-4 text-muted-foreground" aria-hidden />
            <p className="mt-2 text-2xl font-semibold tabular-nums">{value.toLocaleString("en-US")}</p>
            <p className="text-sm text-muted-foreground">{label}</p>
        </a>
    );
}

export function ContributorsPage() {
    const maxWeek = Math.max(1, ...weeks.map((week) => week.commits));
    const maxWork = Math.max(1, ...contributors.map((person) => person.commits + person.mergedPrs));
    const totalWeekCommits = weeks.reduce((sum, week) => sum + week.commits, 0);

    return (
        <main className="custom-scrollbar flex h-full flex-col overflow-auto bg-background">
            <div className="mx-auto w-full max-w-5xl flex-1 space-y-10 p-6 py-12">
                <header className="space-y-3">
                    <h1 className="text-3xl font-bold tracking-tight">Contributors</h1>
                    <p className="max-w-2xl text-foreground/80">
                        Web Utils is open source. These are the people whose code is in it, with their commits and merged pull requests from GitHub. Updated {updated}.
                    </p>
                    <a href={`${GITHUB_REPO_URL}/blob/main/docs/CONTRIBUTING.md`} target="_blank" rel="noopener noreferrer" className="inline-block text-sm font-medium text-primary underline-offset-4 hover:underline">
                        Read the contributing guide →
                    </a>
                </header>

                <section aria-labelledby="repo-stats" className="space-y-3">
                    <h2 id="repo-stats" className="text-lg font-semibold">Repository</h2>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                        <Stat icon={Star} label="Stars" value={data.stats.stars} href={`${GITHUB_REPO_URL}/stargazers`} />
                        <Stat icon={GitFork} label="Forks" value={data.stats.forks} href={`${GITHUB_REPO_URL}/forks`} />
                        <Stat icon={GitMerge} label="Merged PRs" value={data.stats.mergedPrs} href={`${GITHUB_REPO_URL}/pulls?q=is%3Apr+is%3Amerged`} />
                        <Stat icon={CircleCheck} label="Issues done" value={data.stats.closedIssues} href={`${GITHUB_REPO_URL}/issues?q=is%3Aissue+is%3Aclosed+reason%3Acompleted`} />
                        <Stat icon={CircleDot} label="Open issues" value={data.stats.openIssues} href={`${GITHUB_REPO_URL}/issues`} />
                        <Stat icon={GitCommitHorizontal} label="Commits (26 wk)" value={totalWeekCommits} href={`${GITHUB_REPO_URL}/graphs/commit-activity`} />
                    </div>
                </section>

                <section aria-labelledby="people" className="space-y-3">
                    <h2 id="people" className="text-lg font-semibold">People ({contributors.length})</h2>
                    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {contributors.map((person) => (
                            <li key={person.login}>
                                <a href={person.profileUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:bg-muted/50">
                                    {/* eslint-disable-next-line @next/next/no-img-element -- static export, local avatar */}
                                    <img src={person.avatar} alt="" width={48} height={48} loading="lazy" className="size-12 rounded-full border" />
                                    <span className="min-w-0">
                                        <span className="block truncate font-medium">@{person.login}</span>
                                        <span className="block text-sm text-muted-foreground">
                                            {person.commits} commits · {person.mergedPrs} merged PRs
                                        </span>
                                        {person.lastMerged ? (
                                            <span className="block text-xs text-muted-foreground">
                                                Last merge {formatDay(person.lastMerged)}
                                                {person.firstMerged && person.firstMerged !== person.lastMerged ? ` · since ${formatDay(person.firstMerged)}` : ""}
                                            </span>
                                        ) : null}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>

                <section aria-labelledby="share" className="space-y-3">
                    <h2 id="share" className="text-lg font-semibold">Contributions by person</h2>
                    <div className="space-y-2 rounded-xl border p-4" role="list">
                        {contributors.map((person) => {
                            const commitsWidth = (person.commits / maxWork) * 100;
                            const prsWidth = (person.mergedPrs / maxWork) * 100;
                            return (
                                <div key={person.login} role="listitem" className="grid grid-cols-[8rem_1fr] items-center gap-3 text-sm sm:grid-cols-[10rem_1fr]">
                                    <span className="truncate">@{person.login}</span>
                                    <span className="flex h-5 overflow-hidden rounded bg-muted" aria-label={`${person.commits} commits and ${person.mergedPrs} merged pull requests`}>
                                        <span className="bg-primary" style={{ width: `${commitsWidth}%` }} />
                                        <span className="bg-primary/40" style={{ width: `${prsWidth}%` }} />
                                    </span>
                                </div>
                            );
                        })}
                        <p className="flex gap-4 pt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-primary" aria-hidden /> Commits</span>
                            <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-primary/40" aria-hidden /> Merged PRs</span>
                        </p>
                    </div>
                </section>

                {weeks.length ? (
                    <section aria-labelledby="activity" className="space-y-3">
                        <h2 id="activity" className="text-lg font-semibold">Weekly commits, last 26 weeks</h2>
                        <figure className="rounded-xl border p-4">
                            <div className="flex h-40 items-end gap-1" role="img" aria-label={`Weekly commits from ${weeks[0].week} to ${weeks[weeks.length - 1].week}; peak ${maxWeek} in one week.`}>
                                {weeks.map((week) => (
                                    <div key={week.week} className="flex h-full flex-1 flex-col justify-end" title={`Week of ${formatDay(week.week)}: ${week.commits} commits`}>
                                        <div className="min-h-px rounded-t bg-primary" style={{ height: `${(week.commits / maxWeek) * 100}%` }} />
                                    </div>
                                ))}
                            </div>
                            <figcaption className="mt-2 flex justify-between text-xs text-muted-foreground">
                                <span>{formatDay(weeks[0].week)}</span>
                                <span>Peak {maxWeek} commits/week</span>
                                <span>{formatDay(weeks[weeks.length - 1].week)}</span>
                            </figcaption>
                        </figure>
                    </section>
                ) : null}
            </div>
            <Footer />
        </main>
    );
}
