// Optional sub-folder for builds served under a path, set with
// NEXT_PUBLIC_BASE_PATH. PR previews use it: they live at
// dev.webutils.site/pr-<number>/ (base path "/pr-<number>"). Production and
// staging are served from the root, so there it is empty.
// next/link, the router and /_next assets get the prefix from Next.js itself.
// Wrap any other root-relative URL (fetch, wasm, manifest) in withBasePath().
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

/** True for PR preview builds: no ads, no analytics. */
export const IS_PREVIEW = process.env.NEXT_PUBLIC_DEPLOY_ENV === "preview";

export function withBasePath(path: string): string {
    return path.startsWith("/") ? `${BASE_PATH}${path}` : path;
}
