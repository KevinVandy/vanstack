"""Format GitHub review data from stdin for review-threads.sh.

Usage: format_review.py threads <viewer-login> [--all] | format_review.py reviews
"""

import json
import re
import sys


def clean(body):
    # Keep the AI-agent prompt CodeRabbit folds into a <details> block; drop the
    # other folded sections, HTML comments, images, and tags.
    def keep_prompt(match):
        return match.group(0) if "Prompt for AI Agents" in match.group(0) else ""

    body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
    body = re.sub(r"<details>.*?</details>", keep_prompt, body, flags=re.S)
    body = re.sub(r"<picture>.*?</picture>|<img[^>]*>", "", body, flags=re.S)
    body = re.sub(r"</?(details|summary|blockquote|sub|sup|p|br|b|i|a|div|dl|dd)\b[^>]*>", "", body)
    body = re.sub(r"\n---\s*\nIf you found this review helpful.*", "", body, flags=re.S)
    body = re.sub(r"\n{3,}", "\n\n", body)
    return body.strip()


def who(author, viewer):
    if not author:
        return "ghost [human]"
    login = author["login"]
    if login == viewer:
        return f"{login} [you]"
    is_bot = author.get("__typename") == "Bot" or "copilot" in login.lower()
    return f"{login} [{'bot' if is_bot else 'human'}]"


def threads(show_all, viewer):
    nodes = []
    for line in sys.stdin:
        if line.strip():
            page = json.loads(line)
            nodes += page["data"]["repository"]["pullRequest"]["reviewThreads"]["nodes"]

    shown = 0
    for thread in nodes:
        if not show_all and (thread["isResolved"] or thread["isOutdated"]):
            continue
        shown += 1
        if thread["isResolved"]:
            state = "resolved"
        elif thread["isOutdated"]:
            state = "outdated"
        else:
            state = "open"
        line = thread["line"] or thread["originalLine"]
        comments = thread["comments"]["nodes"]
        starter = who(comments[0]["author"], viewer) if comments else "nobody"
        print(f"=== thread {thread['id']} ({state}) {thread['path']}:{line}, started by {starter}")
        for comment in comments:
            sha = ((comment.get("commit") or {}).get("oid") or "")[:8]
            print(f"--- comment {comment['databaseId']} by {who(comment['author'], viewer)} on {sha}")
            print(clean(comment["body"]))
        print()
    print(f"{shown} thread(s) shown of {len(nodes)}.")


def reviews():
    # gh --paginate concatenates JSON arrays.
    pages = sys.stdin.read().strip().replace("]\n[", ",").replace("][", ",")
    latest = {}
    for review in json.loads(pages or "[]"):
        if review["user"]["type"] == "Bot" and review["body"].strip():
            latest[review["user"]["login"]] = review
    for login, review in latest.items():
        print(f"=== review {review['id']} by {login} on {review['commit_id'][:8]}")
        print(clean(review["body"]))
        print()
    if not latest:
        print("No bot review bodies.")


if __name__ == "__main__":
    if sys.argv[1] == "threads":
        threads("--all" in sys.argv[3:], sys.argv[2])
    else:
        reviews()
