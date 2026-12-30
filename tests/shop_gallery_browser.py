"""Focused color-preview behavior against the real built shop."""
import argparse
from playwright.sync_api import expect, sync_playwright


def run(url):
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge", headless=True)
        context = browser.new_context(viewport={"width": 1440, "height": 1100}, reduced_motion="no-preference")
        page = context.new_page()
        page.clock.install()
        requests = []
        page.on("request", lambda request: requests.append(request.url))
        page.goto(url + "/shop/")
        gallery = page.locator("shop-gallery").first
        expect(page.locator("[data-previous], [data-pause], [data-next]")).to_have_count(0)
        expect(page.get_by_role("button", name="Pause", exact=True)).to_have_count(0)
        expect(page.locator("shop-gallery")).to_have_count(5)
        expect(gallery.locator(".gallery-controls")).to_be_visible()
        expect(gallery.locator('[id^="gallery-hint-"]')).to_have_class("sr-only")
        assert gallery.locator('[id^="gallery-hint-"]').bounding_box()["width"] == 1
        gallery.scroll_into_view_if_needed()
        page.mouse.move(0, 0)
        page.wait_for_timeout(200)
        assert not any("youth-tee-royal" in request for request in requests), "Alternate images must not load eagerly"
        initial = gallery.locator("img").get_attribute("src")
        bounds = gallery.locator(".gallery-image").bounding_box()
        page.clock.run_for(6700)
        expect(gallery.locator("[data-color]")).to_have_text("Royal")
        expect(gallery.locator("img")).to_have_js_property("complete", True)
        assert "Royal" in gallery.locator("img").get_attribute("alt")
        assert gallery.locator(".gallery-image").bounding_box() == bounds
        assert page.url.endswith("/shop/")
        gallery.hover()
        page.clock.run_for(14000)
        expect(gallery.locator("[data-color]")).to_have_text("Royal")
        page.mouse.move(0, 0)
        gallery.get_by_role("button", name="White", exact=True).focus()
        page.clock.run_for(14000)
        expect(gallery.locator("[data-color]")).to_have_text("Royal")
        page.keyboard.press("Enter")
        expect(gallery.locator("[data-color]")).to_have_text("White")
        expect(gallery.locator("[data-mode]")).to_have_text("Color held.")
        assert gallery.locator("img").get_attribute("src") == initial
        page.locator("h1").click()
        page.mouse.move(0, 0)
        page.clock.run_for(14000)
        expect(gallery.locator("[data-color]")).to_have_text("White")
        gallery.get_by_role("button", name="Royal", exact=True).click()
        expect(gallery.get_by_role("button", name="Royal", exact=True)).to_have_attribute("aria-pressed", "true")
        expect(gallery.locator("[data-color]")).to_have_text("Royal")
        gallery.get_by_role("button", name="Royal", exact=True).click()
        expect(gallery.locator("[data-mode]")).to_have_text("Cycling colors.")
        page.locator("h1").click()
        page.mouse.move(0, 0)
        page.clock.run_for(6700)
        expect(gallery.locator("[data-color]")).to_have_text("White")
        gallery.get_by_role("button", name="White", exact=True).click()
        expect(gallery.locator("[data-mode]")).to_have_text("Color held.")
        page.locator("h1").click()
        page.mouse.move(0, 0)
        page.clock.run_for(14000)
        expect(gallery.locator("[data-color]")).to_have_text("White")
        gallery.get_by_role("button", name="White", exact=True).click()
        page.locator("h1").click()
        page.mouse.move(0, 0)
        page.evaluate("Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange'))")
        page.clock.run_for(14000)
        expect(gallery.locator("[data-color]")).to_have_text("White")
        page.evaluate("delete document.hidden; document.dispatchEvent(new Event('visibilitychange'))")
        page.locator(".site-footer").scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        page.clock.run_for(14000)
        expect(gallery.locator("[data-color]")).to_have_text("White")
        context.close()

        context = browser.new_context(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
        page = context.new_page()
        page.clock.install()
        page.goto(url + "/shop/")
        expected_colors = [
            ["White", "Royal"], ["Navy / White", "Navy"],
            ["Sport Grey", "Royal", "Navy"], ["True Navy", "Ivory"], ["Blue Spruce", "Ivory"],
        ]
        for gallery, colors in zip(page.locator("shop-gallery").all(), expected_colors):
            gallery.scroll_into_view_if_needed()
            expect(gallery.locator("[data-mode]")).to_have_text("Color held.")
            expect(gallery.locator("button")).to_have_text(colors)
            assert gallery.locator("a button").count() == 0
            for button in gallery.locator("button").all():
                bounds = button.bounding_box()
                assert 32 <= bounds["height"] < 44 and bounds["width"] >= 32, bounds
            color = gallery.locator("[data-color]").inner_text()
            page.clock.run_for(14000)
            expect(gallery.locator("[data-color]")).to_have_text(color)
            for color in colors:
                gallery.get_by_role("button", name=color, exact=True).click()
                expect(gallery.locator("[data-color]")).to_have_text(color)
                expect(gallery.locator("img")).to_have_js_property("complete", True)
                assert gallery.locator("img").evaluate("i => i.naturalWidth > 0")
            gallery.get_by_role("button", name=colors[-1], exact=True).click()
            expect(gallery.locator("[data-mode]")).to_have_text("Cycling colors.")
            page.locator("h1").focus()
            page.evaluate("document.activeElement.blur()")
            gallery.scroll_into_view_if_needed()
            page.mouse.move(0, 0)
            page.wait_for_timeout(200)
            page.clock.run_for(6700)
            expect(gallery.locator("[data-color]")).to_have_text(colors[0])
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        for index in [4, 5, 6, 7]:
            expect(page.locator(".shop-card").nth(index).locator("shop-gallery, button")).to_have_count(0)
        context.close()

        context = browser.new_context(viewport={"width": 1440, "height": 1100}, reduced_motion="reduce")
        page = context.new_page()
        page.route("**/*youth-tee-royal-34402078.jpg", lambda route: route.fulfill(status=404, body="Missing test image"))
        page.goto(url + "/shop/")
        gallery = page.locator("shop-gallery").first
        initial = gallery.locator("img").get_attribute("src")
        gallery.get_by_role("button", name="Royal", exact=True).click()
        expect(gallery.locator(".gallery-error")).to_be_visible()
        expect(gallery.locator(".gallery-error")).to_contain_text("Could not load the Royal preview")
        assert gallery.locator("img").get_attribute("src") == initial
        expect(gallery.locator("[data-color]")).to_have_text("White")
        expect(gallery.locator("[data-mode]")).to_have_text("Color held.")
        context.close()
        browser.close()
    print("PASS: compact color-only controls, all five galleries including hat, lazy decoded loading, autoplay, hover/focus/background/offscreen suspension, persistent color hold/reselect resume, reduced-motion, no navigation, no image shifts and explicit load errors.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", required=True)
    run(parser.parse_args().url.rstrip("/"))
