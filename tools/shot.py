#!/usr/bin/env python3
"""Take screenshots of pages in this repo with headless Chromium.

    python3 tools/shot.py '[{"out": "shots/a.png", "url": "dev/stage.html?part=shrimp&paused",
                             "size": [900, 600], "js": "stage.advance(2); stage.render()"}]'

Each job opens `url` (relative to the repo, served on localhost:8124), waits
for `window.ready`, runs `js`, waits `wait` milliseconds if asked to, then
saves the page to `out`. three.js is served from node_modules, not the CDN.
Start the server first:  python3 -m http.server 8124
"""
import json
import re
import sys

from playwright.sync_api import sync_playwright

BASE = "http://localhost:8124/"
THREE = "node_modules/three/"
CDN = re.compile(r"npm/three@[\d.]+/(.*)$")
# WebGL without a graphics card.
GL_FLAGS = [
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--ignore-gpu-blocklist",
]


def serve_three_locally(route):
    """The real page loads three.js from a CDN; serve it from node_modules instead."""
    cdn = CDN.search(route.request.url)
    if cdn:
        return route.fulfill(path=THREE + cdn[1], content_type="text/javascript",
                             headers={"access-control-allow-origin": "*"})
    if "localhost" in route.request.url:
        return route.continue_()
    return route.abort()


def report(message):
    """Prints what the page complains about, except the software renderer's own grumbling."""
    if message.type in ("error", "warning") and "GPU stall" not in message.text:
        print(message.type, message.text[:700])


def main():
    jobs = json.loads(sys.argv[1])
    with sync_playwright() as p:
        browser = p.chromium.launch(args=GL_FLAGS)
        for job in jobs:
            width, height = job.get("size", [900, 600])
            page = browser.new_page(viewport={"width": width, "height": height})
            page.on("console", report)
            page.on("pageerror", lambda error: print("PAGE ERROR", error))
            page.route("**/*", serve_three_locally)
            page.goto(BASE + job["url"])
            page.wait_for_function("window.ready", timeout=90000)
            if job.get("js"):
                page.evaluate(job["js"])
            if job.get("wait"):
                page.wait_for_timeout(job["wait"])
            page.screenshot(path=job["out"])
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
