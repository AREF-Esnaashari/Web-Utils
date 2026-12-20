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
# up in the repository. If another run pushed in between, it starts again from
# the new tip. Needs GITHUB_TOKEN (contents: write) and GITHUB_REPOSITORY;
# MESSAGE sets the commit message.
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

for attempt in 1 2 3 4 5; do
  cd "$work"
  rm -rf pages
  if git ls-remote --exit-code --heads "$remote" gh-pages >/dev/null 2>&1; then
    git clone -q --depth 1 --branch gh-pages "$remote" pages
    lease="refs/heads/gh-pages:$(git -C pages rev-parse HEAD)"
  else
    git init -q -b gh-pages pages
    lease="refs/heads/gh-pages:"
  fi
  cd pages

  case "$mode" in
    staging)
      find . -mindepth 1 -maxdepth 1 ! -name .git ! -name 'pr-[0-9]*' -exec rm -rf {} +
      cp -a "$site/." .
      ;;
    preview)
      rm -rf "pr-$number"
      cp -a "$site" "pr-$number"
      ;;
    remove)
      rm -rf "pr-$number"
      ;;
  esac

  git add -A
  if git diff --cached --quiet; then
    echo "gh-pages already up to date."
    exit 0
  fi
  tree=$(git write-tree)
  commit=$(git -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
    commit-tree "$tree" -m "$message")
  if git push -q --force-with-lease="$lease" "$remote" "$commit:refs/heads/gh-pages"; then
    echo "Pushed gh-pages: $message"
    exit 0
  fi
  echo "gh-pages changed while updating it; trying again ($attempt/5)."
  sleep $((attempt * 3))
done

echo "::error::Could not update gh-pages after 5 attempts." >&2
exit 1
