#!/usr/bin/env python3
"""Open the real page in headless Chromium and check that it works.

    python3 tools/check.py [--shots]

three.js is served from node_modules instead of the CDN, so the check also
runs offline. It looks for script errors, taps every animal for its name,
taps the food jar, and with --shots saves screenshots at phone and desktop
sizes.
Start the server first:  python3 -m http.server 8124
"""
import re
import sys

from playwright.sync_api import sync_playwright

BASE = "http://localhost:8124/"
THREE = "node_modules/three/"
# WebGL without a graphics card.
GL_FLAGS = [
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--ignore-gpu-blocklist",
]
EXPECTED = {
    "clown": "Amphiprion ocellaris",
    "gramma": "Gramma loreto",
    "firefish": "Nemateleotris magnifica",
    "shrimp": "Lysmata amboinensis",
    "hermit": "Clibanarius tricolor",
}
problems = []


def route(request_route):
    url = request_route.request.url
    cdn = re.search(r"npm/three@[\d.]+/(.*)$", url)
    if cdn:
        return request_route.fulfill(path=THREE + cdn[1], content_type="text/javascript",
                                     headers={"access-control-allow-origin": "*"})
    if "localhost" in url:
        return request_route.continue_()
    return request_route.abort()


def open_page(browser, width, height, saved=None):
    page = browser.new_page(viewport={"width": width, "height": height}, has_touch=True)
    page.on("pageerror", lambda error: problems.append(f"page error: {error}"))
    page.on("console", lambda m: problems.append(f"console {m.type}: {m.text[:300]}")
            if m.type == "error" and "ERR_FAILED" not in m.text else None)
    page.route("**/*", route)
    if saved is not None:
        page.add_init_script(f"localStorage.setItem('reef-tank', {saved!r})")
    page.add_init_script("window.__reef = {}")
    page.goto(BASE + "index.html?debug")
    page.wait_for_function("window.ready", timeout=120000)
    page.wait_for_timeout(800)
    return page


def tap_animals(page):
    """Taps each animal where it is drawn and reads the name tag."""
    where = """(i) => {
        const animal = reef.life.animals[i];
        const at = reef.scene.toScreen((out) => out.copy(animal.view.position));
        return at && [animal.species, at[0], at[1]];
    }"""
    for index in range(6):
        seen = None
        for _ in range(10):
            spot = page.evaluate(where, index)
            if spot:
                page.touchscreen.tap(spot[1], spot[2])
                page.wait_for_timeout(150)
                seen = page.evaluate("document.getElementById('name').textContent")
                if seen == EXPECTED[spot[0]]:
                    break
            page.wait_for_timeout(900)
        if not spot or seen != EXPECTED[spot[0]]:
            problems.append(f"animal {index}: tapped and saw {seen!r}")


def tap_bottle(page):
    """Taps the food jar and waits for food to reach the water."""
    at = page.evaluate("reef.scene.toScreen((out) => out.set(3.02, 0.55, 1.85))")
    page.touchscreen.tap(at[0], at[1])
    try:
        page.wait_for_function("reef.life.foods.length > 0", timeout=30000)
    except Exception:
        problems.append("tapping the jar brought no food")


def main():
    shots = "--shots" in sys.argv
    with sync_playwright() as p:
        browser = p.chromium.launch(args=GL_FLAGS)

        page = open_page(browser, 393, 760)
        visible = page.evaluate("document.body.innerText.trim()")
        controls = page.evaluate("document.querySelectorAll('button, input, select, nav').length")
        if visible or controls:
            problems.append(f"the page shows text or controls: {visible!r}, {controls}")
        if shots:
            page.wait_for_timeout(1500)
            page.screenshot(path="shots/page-phone.png")
        tap_animals(page)
        tap_bottle(page)
        page.close()

        for saved in ['{"at":1,"data":{"version":1,"animals":[1,2,3]}}', "not json", '{"at":5,"data":null}']:
            page = open_page(browser, 360, 640, saved)
            page.close()

        if shots:
            page = open_page(browser, 1280, 800)
            page.wait_for_timeout(1500)
            page.screenshot(path="shots/page-desktop.png")
            page.close()
        browser.close()

    for problem in problems:
        print("PROBLEM", problem)
    print("ok" if not problems else f"{len(problems)} problem(s)")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
