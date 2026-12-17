"""Find proof sections by path, title or heading. Use --body for prose."""
import argparse
import json
from pathlib import Path
import re
import subprocess
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
HEADING = re.compile(r"^(#{1,6})\s+(.+)")
LINK = re.compile(r"\]\(([^()\s]+)\)")
FENCE = re.compile(r"^ {0,3}(\x60{3,}|~{3,})")


def documents(folder, archive):
    paths = subprocess.check_output(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard", "--", "*.md"],
        cwd=ROOT,
    ).decode().split("\0")
    for name in sorted(set(paths) - {""}):
        path = Path(name)
        if not archive and path.parts[0] in ("packages", "sources"):
            continue
        file = ROOT / path
        if (not folder or Path(folder) in path.parents) and file.is_file() and not file.is_symlink():
            yield path, file.read_text(encoding="utf-8").splitlines()


def prose(lines):
    fence = ""
    for number, line in enumerate(lines, 1):
        marker = FENCE.match(line)
        if fence:
            if marker and marker[1].startswith(fence) and not line[marker.end():].strip():
                fence = ""
        elif marker:
            fence = marker[1]
        else:
            yield number, line


def normalize(text):
    return " ".join(re.findall(r"\w+", text.casefold().replace("_", " ")))


def search(path, lines, terms, body):
    """Return one best hit per file, preferring headings over incidental mentions."""
    title = path.stem if path.stem != "README" else path.parent.name
    heading = ""
    candidates = []
    for number, line in prose(lines):
        match = HEADING.match(line)
        if match:
            heading = match[2].strip()
            if match[1] == "#":
                title = heading
        elif not body and number != 1:
            continue
        text = normalize(line if body else heading)
        context = normalize(f"{path} {title} {heading}")
        if all(term in context or term in text for term in terms):
            score = (not match, -sum(term in text for term in terms), number)
            candidates.append((score, number, title, heading))
    if candidates:
        score, number, title, heading = min(candidates)
        return score[:2], dict(path=str(path), line=number, title=title, heading=heading)


def broken_links(path, lines):
    for number, line in prose(lines):
        for target in LINK.findall(line):
            name = unquote(re.split(r"[?#]", target)[0])
            # Ignore URLs, same-page fragments and bracketed algebra like [x](f).
            if not name or ":" in name or not (Path(name).suffix or name.endswith("/")):
                continue
            resolved = (ROOT / path.parent / name).resolve()
            if ROOT not in resolved.parents or not resolved.exists():
                yield f"{path}:{number} missing {target}"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("terms", nargs="*", help="all terms must match, quote phrases")
    parser.add_argument("--folder", help="repository-relative directory")
    parser.add_argument("--body", action="store_true", help="also match text outside fenced code")
    parser.add_argument("--archives", action="store_true", help="include sources and packages")
    parser.add_argument("--json", action="store_true", help="output a JSON array")
    parser.add_argument("--limit", type=int, default=10, help="result limit, 0 for all")
    parser.add_argument("--check", action="store_true", help="check local inline file links instead")
    args = parser.parse_args()
    if args.limit < 0:
        parser.error("--limit must be nonnegative")
    docs = documents(args.folder, args.archives)
    if args.check:
        errors = []
        count = 0
        for path, lines in docs:
            count += 1
            errors.extend(broken_links(path, lines))
        if not count:
            parser.error("no Markdown files in scope")
        if errors:
            raise SystemExit("\n".join(errors))
        print(f"Checked local file links in {count} Markdown files.")
        return
    terms = [normalize(t) for t in args.terms]
    if not all(terms):
        parser.error("each term needs at least one letter or digit")
    # Use the live theory guide as the tie-breaker, without a second registry.
    guide = (ROOT / "THEORY.md").read_text(encoding="utf-8")
    featured = {target.split("#")[0]: i for i, target in enumerate(LINK.findall(guide))}
    hits = []
    for path, lines in docs:
        result = search(path, lines, terms, args.body)
        if result:
            hits.append(result)
    def priority(item):
        score, row = item
        name = row["path"]
        return score, featured.get(name, len(guide)), name.startswith("research-tracks/")

    hits.sort(key=priority)
    rows = [row for _, row in hits[:args.limit or None]]
    if args.json:
        print(json.dumps(rows, ensure_ascii=False))
    else:
        for row in rows:
            label = row["title"]
            if row["heading"] and row["heading"] != label:
                label += " > " + row["heading"]
            print(f"{row['path']}:{row['line']}  {label}")


if __name__ == "__main__":
    main()
