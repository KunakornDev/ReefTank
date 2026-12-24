#!/usr/bin/env python3
"""Photograph the tank for the still pictures that index.html opens with.

    python3 tools/still.py

Run it after any change to how the tank looks. Each picture shows the page's
own opening view for one shape of screen, with room to spare around it, so that
whatever a screen crops away, the tank lies where the living one will appear.
Start the server first:  python3 -m http.server 8124
"""
import io

from PIL import Image
from playwright.sync_api import sync_playwright

from shot import BASE, GL_FLAGS, serve_three_locally

# For each picture: its size, and the shape of screen (width over height) to back away for.
STILLS = {
    "assets/tank-tall.webp": ((450, 1070), 0.5),
    "assets/tank-card.webp": ((560, 900), 0.72),
    "assets/tank-square.webp": ((799, 800), None),
    "assets/tank-wide.webp": ((1000, 454), None),
}
# The opening view of an upright screen backs away until the width of the tank fits
# (see camera.js). This takes that view, then opens the lens upward and downward.
FRAME_UPRIGHT = """(shape) => {
    const { camera } = reef.scene.debug;
    const halfWidth = Math.tan((camera.fov * Math.PI) / 360) * shape;
    camera.position.z = Math.max(10.8, 8.9 / shape);
    camera.fov = (Math.atan(halfWidth / camera.aspect) * 360) / Math.PI;
    camera.updateProjectionMatrix();
}"""


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(args=GL_FLAGS)
        for path, ((width, height), shape) in STILLS.items():
            page = browser.new_page(viewport={"width": width, "height": height}, device_scale_factor=2)
            page.route("**/*", serve_three_locally)
            page.goto(BASE + "index.html?debug")
            page.wait_for_function("window.ready", timeout=180000)
            if shape:
                page.evaluate(FRAME_UPRIGHT, shape)
                page.wait_for_timeout(600)
            page.add_style_tag(content="#still { visibility: hidden } #tank { transition: none !important }")
            picture = Image.open(io.BytesIO(page.screenshot())).convert("RGB")
            picture.save(path, quality=84, method=6)
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
