#!/usr/bin/env bash
# Updates the gh-pages branch that publish-pages.yml serves at
# https://dev.webutils.site: staging at the root, and one folder pr-<number>/
# per open pull request.
#
#   update-gh-pages.sh staging <site dir>           replace the root, keep the pr-<number>/ folders
#   update-gh-pages.sh preview <number> <site dir>  replace pr-<number>/
#   update-gh-pages.sh remove <number>              delete pr-<number>/
#
# The branch is pushed as one commit with no history, so old builds never pile
# up in the repository. It is fast because it never downloads the site: it
# fetches only the branch's folder listings (no file contents), builds the new
# top-level folder listing from them, and uploads only the new files. If
# another run pushed in between, it starts again from the new tip. Needs
# GITHUB_TOKEN (contents: write) and GITHUB_REPOSITORY; MESSAGE sets the commit
# message.
set -euo pipefail

mode=${1:-}
number=""
site=""
case "$mode" in
  staging) site=$(realpath "$2") ;;
  preview) number=$2; site=$(realpath "$3") ;;
  remove) number=$2 ;;
  *) echo "usage: $0 staging <dir> | preview <number> <dir> | remove <number>" >&2; exit 2 ;;
esac
if [ "$mode" != staging ] && ! [[ "$number" =~ ^[0-9]+$ ]]; then
  echo "::error::Pull request number '$number' is not a number." >&2
  exit 2
fi

remote=${GH_PAGES_REMOTE:-"https://x-access-token:${GITHUB_TOKEN}@github.com/${GITHUB_REPOSITORY}.git"}
message=${MESSAGE:-"Update $mode"}
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

git init -q --bare "$work/repo.git"
export GIT_DIR="$work/repo.git"
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git remote add origin "$remote"

# The tree of a folder on disk (its files are written into the local repository).
tree_of() {
  GIT_INDEX_FILE="$work/index" git --work-tree="$1" add -A .
  GIT_INDEX_FILE="$work/index" git write-tree
  rm -f "$work/index"
}

site_tree=""
[ -n "$site" ] && site_tree=$(tree_of "$site")

for attempt in 1 2 3 4 5; do
  if git fetch -q --depth 1 --filter=blob:none origin "+refs/heads/gh-pages:refs/remotes/origin/gh-pages" 2>/dev/null; then
    base=$(git rev-parse refs/remotes/origin/gh-pages)
    lease="refs/heads/gh-pages:$base"
    entries=$(git ls-tree "$base^{tree}")
  else
    base=""
    lease="refs/heads/gh-pages:"
    entries=""
  fi
  others() { printf '%s\n' "$entries" | grep -v -P "$1" | grep -v '^$' || true; }

  case "$mode" in
    staging) listing=$({ git ls-tree "$site_tree" | grep -v -P '\tpr-[0-9]+$' || true; printf '%s\n' "$entries" | grep -P '\tpr-[0-9]+$' || true; }) ;;
    preview) listing=$({ others "\tpr-$number\$"; printf '040000 tree %s\tpr-%s\n' "$site_tree" "$number"; }) ;;
    remove) listing=$(others "\tpr-$number\$") ;;
  esac
  if [ -z "$base" ] && [ -z "$listing" ]; then
    echo "gh-pages already up to date."
    exit 0
  fi
  tree=$({ printf '%s\n' "$listing" | grep -v '^$' || true; } | git mktree --missing)
  if [ -n "$base" ] && [ "$tree" = "$(git rev-parse "$base^{tree}")" ]; then
    echo "gh-pages already up to date."
    exit 0
  fi
  commit=$(git commit-tree "$tree" -m "$message")
  if git push -q --force-with-lease="$lease" origin "$commit:refs/heads/gh-pages"; then
    echo "Pushed gh-pages: $message"
    exit 0
  fi
  echo "gh-pages changed while updating it; trying again ($attempt/5)."
  sleep $((attempt * 3))
done

echo "::error::Could not update gh-pages after 5 attempts." >&2
exit 1
