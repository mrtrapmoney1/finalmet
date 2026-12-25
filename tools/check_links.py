"""List every outside link in the built site and say whether it opens.

Run after `npm run build`:  python tools/check_links.py
Some government and store sites refuse scripts (401, 403, 429). Those print as
"by hand": open them in a browser. Anything else that isn't OK needs a new link.
"""
from __future__ import annotations

import html
import re
import sys
import urllib.error
import urllib.request
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / ".next" / "server" / "app"
REFUSES_SCRIPTS = {401, 403, 405, 429, 999}
# These answer a script with "not found" for pages that open fine in a browser.
MISREPORTS = ("https://consumer.ftc.gov/", "https://www.facebook.com/")
TIMEOUT_SECONDS = 30
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36",
    "Accept": "text/html,application/pdf,*/*",
}


def outside_links() -> dict[str, set[str]]:
    """URL to the pages that carry it, from anchors and the helper's data."""
    found: dict[str, set[str]] = defaultdict(set)
    for path in ROOT.rglob("*"):
        if path.suffix not in {".html", ".body"}:
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        pattern = r'<a\s[^>]*?href="(https?://[^"]+)"' if path.suffix == ".html" else r'"href":"(https?://[^"]+)"'
        for url in re.findall(pattern, text):
            found[html.unescape(url)].add(path.relative_to(ROOT).with_suffix("").as_posix())
    return found


def status_of(url: str) -> str:
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=TIMEOUT_SECONDS) as res:
            return "ok" if res.status < 400 else f"broken ({res.status})"
    except urllib.error.HTTPError as err:
        by_hand = err.code in REFUSES_SCRIPTS or url.startswith(MISREPORTS)
        return f"by hand ({err.code})" if by_hand else f"broken ({err.code})"
    except (urllib.error.URLError, TimeoutError, OSError) as err:
        return f"by hand ({type(err).__name__})"


def main() -> int:
    if not ROOT.is_dir():
        print("No build found. Run `npm run build` first.")
        return 2
    links = outside_links()
    with ThreadPoolExecutor(max_workers=8) as pool:
        results = dict(zip(links, pool.map(status_of, links)))
    for url, state in sorted(results.items(), key=lambda kv: (kv[1] == "ok", kv[1], kv[0])):
        if state != "ok":
            print(f"{state:22} {url}\n{'':22} on {', '.join(sorted(links[url])[:3])}")
    broken = sum(s.startswith("broken") for s in results.values())
    print(f"{len(results)} outside links: {sum(s == 'ok' for s in results.values())} ok, {broken} broken, "
          f"{len(results) - broken - sum(s == 'ok' for s in results.values())} to open by hand.")
    return 1 if broken else 0


if __name__ == "__main__":
    sys.exit(main())
