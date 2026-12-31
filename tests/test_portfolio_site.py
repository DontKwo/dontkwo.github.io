"""Verify dontkwo.github.io Astryx layout, dark/light themes, filters, and evidence."""

from __future__ import annotations

import importlib
import json
import os
from pathlib import Path
import subprocess
import sys
import time
from typing import Any, Generator
from urllib.request import urlopen

from playwright.sync_api import sync_playwright
import pytest

ROOT_DIR = Path(__file__).resolve().parents[1]
SHOTS_DIR = ROOT_DIR / "assets" / "screenshots"
EVIDENCE_PATH = ROOT_DIR / "tests" / "ui_evidence.json"
NODE_ID = "tests/test_portfolio_site.py::test_portfolio_viewports_themes_and_filters"


@pytest.fixture()
def site_url() -> Generator[str, None, None]:
    npx = "npx.cmd" if os.name == "nt" else "npx"
    proc = subprocess.Popen(
        [npx, "vite", "preview", "--host", "127.0.0.1", "--port", "4175", "--strictPort"],
        cwd=str(ROOT_DIR / "ui"),
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    url = "http://127.0.0.1:4175/"
    try:
        deadline = time.monotonic() + 20.0
        while time.monotonic() < deadline:
            if proc.poll() is not None:
                raise RuntimeError(f"Preview exited early: {proc.returncode}")
            try:
                with urlopen(url, timeout=2.0) as resp:
                    if resp.status == 200:
                        break
            except Exception:
                time.sleep(0.25)
        yield url
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=5.0)
        except subprocess.TimeoutExpired:
            proc.kill()
            proc.wait(timeout=5.0)


def _toolchain_root() -> Path | None:
    for cand in (
        os.environ.get("ADT_ROOT", ""),
        str(ROOT_DIR / ".toolchain" / "ai-dev-tools"),
        str(Path.home() / "projects" / "ai-dev-tools"),
    ):
        if cand and (Path(cand) / "src" / "adt" / "linter" / "ui_engine.py").exists():
            return Path(cand)
    return None


def _attach_hashes(interactions: list[dict[str, Any]]) -> None:
    root = _toolchain_root()
    if root is None:
        return
    src_dir = str(root / "src")
    sys.path.insert(0, src_dir)
    try:
        ui_config = importlib.import_module("adt.linter.ui_config")
        ui_engine = importlib.import_module("adt.linter.ui_engine")
        manifest = ui_engine.build_manifest(ROOT_DIR, ui_config.load_ui_config(ROOT_DIR))
        hashes = {c.id: c.source_hash for c in manifest.controls}
        for entry in interactions:
            digest = hashes.get(entry["control_id"])
            if digest:
                entry["source_hash"] = digest
    finally:
        if src_dir in sys.path:
            sys.path.remove(src_dir)


def _luminance(rgb: str) -> float:
    nums = [int(p) for p in "".join(c if c.isdigit() else " " for c in rgb).split()]
    if len(nums) < 3:
        return 0.0
    red_term = 0.2126 * nums[0]
    green_term = 0.7152 * nums[1]
    blue_term = 0.0722 * nums[2]
    return red_term + green_term + blue_term


def test_portfolio_viewports_themes_and_filters(site_url: str) -> None:
    SHOTS_DIR.mkdir(parents=True, exist_ok=True)
    interactions: list[dict[str, Any]] = []

    def rec(control_id: str, kind: str) -> None:
        interactions.append(
            {
                "control_id": control_id,
                "input_kind": kind,
                "trusted": True,
                "control_state": "enabled",
                "test_node_id": NODE_ID,
                "sequence_number": len(interactions) + 1,
                "screen_state_id": "portfolio",
            }
        )

    with sync_playwright() as pw:
        try:
            browser = pw.chromium.launch(headless=True)
        except Exception:  # noqa: 10
            browser = pw.chromium.launch(channel="msedge", headless=True)

        context = browser.new_context(viewport={"width": 1280, "height": 800}, color_scheme="dark")
        page = context.new_page()
        page.goto(site_url, wait_until="networkidle")
        page.wait_for_selector("#appList article")

        assert page.locator("#appList article").count() == 12
        bg_dark = page.evaluate("() => getComputedStyle(document.body).backgroundColor")
        assert _luminance(bg_dark) < 45.0
        page.screenshot(path=str(SHOTS_DIR / "01_portfolio_dark.png"), full_page=False)

        page.click('[data-testid="header.theme_toggle"]')
        rec("header.theme_toggle", "mouse")
        page.wait_for_timeout(120)
        bg_light = page.evaluate("() => getComputedStyle(document.body).backgroundColor")
        assert _luminance(bg_light) > 180.0
        page.screenshot(path=str(SHOTS_DIR / "02_portfolio_light.png"), full_page=False)
        page.click('[data-testid="header.theme_toggle"]')

        for tid, expect in (
            ("filter.productivity", 4),
            ("filter.engineering", 2),
            ("filter.learning", 2),
            ("filter.system", 4),
            ("filter.all", 12),
        ):
            page.click(f'[data-testid="{tid}"]')
            rec(tid, "mouse")
            assert page.locator("#appList article").count() == expect

        page.fill('[data-testid="filter.search"]', "MovePlanner")
        rec("filter.search", "keyboard")
        assert page.locator("#appList article").count() == 1
        page.fill('[data-testid="filter.search"]', "")
        assert page.locator("#appList article").count() == 12

        context.route("https://**/*", lambda r: r.fulfill(status=200, content_type="text/html", body="<html>ok</html>"))
        for link_tid in ("app.demo_link", "app.release_link", "app.source_link", "footer.github_link"):
            with page.expect_popup() as pop_info:
                page.locator(f'[data-testid="{link_tid}"]').first.click()
            pop_info.value.close()
            rec(link_tid, "mouse")

        for width, height in ((360, 780), (768, 1024), (1920, 1080)):
            page.set_viewport_size({"width": width, "height": height})
            page.wait_for_timeout(100)
            overflow = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
            assert not overflow, f"Overflow at {width}x{height}"

        browser.close()

    _attach_hashes(interactions)
    payload = {
        "run_id": f"playwright-{int(time.time())}",
        "framework": "web",
        "commit": "head",
        "interactions": interactions,
    }
    EVIDENCE_PATH.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
