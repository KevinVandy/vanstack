#!/usr/bin/env bash
# Compact access to pull request review threads.
#
#   review-threads.sh list <pr> [--all]          unresolved threads that still apply (--all: every thread)
#   review-threads.sh reviews <pr>               latest review body from each bot (nitpicks, outside-diff comments)
#   review-threads.sh reply <pr> <comment-id> <body>
#   review-threads.sh resolve <thread-id>
#
# Run inside the repository checkout. Requires gh and python3.
set -euo pipefail

here=$(cd "$(dirname "$0")" && pwd)
usage() { sed -n '2,9p' "$0" | sed 's/^# \{0,1\}//'; exit 2; }
[ $# -ge 1 ] || usage
cmd=$1; shift

case "$cmd" in
  list)
    [ $# -ge 1 ] || usage
    nwo=$(gh repo view --json nameWithOwner -q .nameWithOwner)
    gh api graphql --paginate \
      -F owner="${nwo%/*}" -F name="${nwo#*/}" -F pr="$1" \
      -f query='
        query($owner: String!, $name: String!, $pr: Int!, $endCursor: String) {
          repository(owner: $owner, name: $name) {
            pullRequest(number: $pr) {
              reviewThreads(first: 50, after: $endCursor) {
                pageInfo { hasNextPage endCursor }
                nodes {
                  id isResolved isOutdated path line originalLine
                  comments(first: 30) {
                    nodes { databaseId author { __typename login } body commit { oid } }
                  }
                }
              }
            }
          }
        }' \
      | python3 "$here/format_review.py" threads "$(gh api user -q .login)" "${2:-}"
    ;;

  reviews)
    [ $# -ge 1 ] || usage
    gh api --paginate "repos/{owner}/{repo}/pulls/$1/reviews" \
      | python3 "$here/format_review.py" reviews
    ;;

  reply)
    [ $# -ge 3 ] || usage
    gh api -X POST "repos/{owner}/{repo}/pulls/$1/comments/$2/replies" -f body="$3" -q .html_url
    ;;

  resolve)
    [ $# -ge 1 ] || usage
    gh api graphql -f id="$1" \
      -f query='mutation($id: ID!) { resolveReviewThread(input: { threadId: $id }) { thread { isResolved } } }' \
      -q '.data.resolveReviewThread.thread.isResolved'
    ;;

  *) usage ;;
esac
