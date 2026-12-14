#!/usr/bin/env python3
"""Read-only selector for private integer-complexity review packets."""
import argparse
import json
from pathlib import Path
import re
import subprocess

root = Path(__file__).resolve().parents[1]
sha = re.compile(r"[0-9a-f]{40}")
roles = ("review", "synthesis")

def select(queue, git_hash, role, blocked=()):
    if queue.get("schema") != 1:
        raise ValueError("unsupported queue schema")
    seen = set()
    stale = []
    ready = []
    for c in queue["claims"]:
        identifier = c["id"]
        source = c["source"]
        if identifier in seen or not sha.fullmatch(source["blob"]):
            raise ValueError(f"duplicate ID or invalid source blob: {identifier}")
        seen.add(identifier)
        if (c["role"] not in roles or
            c["theory"] not in ("candidate", "not_assessed", "independently_checked") or
            c["replay"] not in ("unrun", "reported", "independently_replayed") or
            not all(c[key].strip() for key in ("scope", "origin", "question"))):
            raise ValueError(f"invalid statuses or incomplete scope: {identifier}")
        if c["theory"] == "independently_checked" and not c.get("review_evidence"):
            raise ValueError(f"missing independent proof review: {identifier}")
        if c["replay"] == "independently_replayed" and not c.get("replay_evidence"):
            raise ValueError(f"missing independent replay: {identifier}")
        for key in ("review_evidence", "replay_evidence"):
            evidence = c.get(key)
            if evidence and (not sha.fullmatch(evidence["commit"]) or
                             evidence["reviewer"] == c["origin"] or not evidence["reviewer"]):
                raise ValueError(f"invalid independent evidence: {identifier}")
        if git_hash(source["path"]) != source["blob"] or any(
            c.get(k) and git_hash(c[k]["path"], c[k]["commit"]) is None
            for k in ("review_evidence", "replay_evidence")
        ):
            stale.append(identifier)
            continue
        key = identifier + "@" + source["blob"]
        if c["role"] == role and key not in blocked:
            ready.append(dict(c, packet=key))
    return ready, stale

def git_hash(path, revision=""):
    p = Path(path)
    if p.is_absolute() or ".." in p.parts or not p.parts:
        raise ValueError("expected a repository-relative path")
    git = subprocess.run(["git", "-C", str(root), "rev-parse", "--verify",
                          revision + ":" + p.as_posix()],
                         text=True, capture_output=True, check=False)
    return git.stdout.strip() if git.returncode == 0 else None

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--role", choices=roles, default="review")
    parser.add_argument("--limit", type=int, default=2)
    parser.add_argument("--exclude", action="append", default=[])
    options = parser.parse_args()
    if options.limit < 1:
        parser.error("--limit must be positive")
    queue = json.loads(Path(__file__).with_name("proof-queue.json").read_text())
    ready, stale = select(queue, git_hash, options.role, set(options.exclude))
    print(json.dumps({"ready": ready[:options.limit], "stale": stale}, indent=2))
