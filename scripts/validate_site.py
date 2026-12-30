#!/usr/bin/env python3
"""Lightweight integrity checks for the MADDA static website."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "website"
errors = []

for required in ("index.html", "app.js", "styles.css"):
    if not (WEB / required).is_file():
        errors.append(f"Missing required website file: website/{required}")

if not errors:
    html = (WEB / "index.html").read_text(encoding="utf-8")
    js = (WEB / "app.js").read_text(encoding="utf-8")
    css = (WEB / "styles.css").read_text(encoding="utf-8")

    for asset in ('href="styles.css"', 'src="app.js"'):
        if asset not in html:
            errors.append(f"index.html does not reference {asset}")

    # The keys in the page registry are the only valid top-level app routes.
    registry = re.search(r"const pages\s*=\s*\{(.*?)\n\};", js, re.S)
    if not registry:
        errors.append("Could not find the page registry in app.js")
        routes = set()
    else:
        routes = set(re.findall(r"(?:^|[,\n])\s*(['\"]?)([a-z][a-z-]*)\1\s*:", registry.group(1)))

    keys = {item[1] for item in routes}
    for route in re.findall(r'href="#/([^"]+)"', html + js):
        route = route.split("/", 1)[0].split("#", 1)[0]
        if route and route not in keys:
            errors.append(f"Link points to missing route: #/{route}")

    if "function render()" not in js or "hashchange" not in js:
        errors.append("Hash navigation renderer or listener is missing")
    if "@media" not in css or "prefers-reduced-motion" not in css:
        errors.append("Responsive/reduced-motion CSS checks are missing")

if errors:
    print("MADDA validation failed:")
    for error in errors:
        print(f" - {error}")
    sys.exit(1)

print("MADDA static website checks passed.")
