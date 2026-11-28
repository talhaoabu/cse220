"""Build assets/og-image.jpg (1200x630, < 300 KB) from tools/og-template.html.

Usage:  python tools/build_og.py
Needs:  Microsoft Edge or Google Chrome (headless screenshot) + Pillow.
"""
import os, shutil, subprocess, tempfile
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
TEMPLATE = ROOT / "tools" / "og-template.html"
OUT = ROOT / "assets" / "og-image.jpg"
W, H, MAX_BYTES = 1200, 630, 300 * 1024

CANDIDATES = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    shutil.which("google-chrome") or "", shutil.which("chromium") or "",
]
browser = next((c for c in CANDIDATES if c and os.path.exists(c)), None)
if not browser:
    raise SystemExit("Edge/Chrome not found")

with tempfile.TemporaryDirectory() as tmp:
    png = Path(tmp) / "og.png"
    subprocess.run([browser, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                    "--force-device-scale-factor=1", f"--window-size={W},{H}",
                    "--virtual-time-budget=5000", "--allow-file-access-from-files",
                    f"--screenshot={png}", TEMPLATE.as_uri()],
                   check=True, capture_output=True)
    img = Image.open(png).convert("RGB")
    if img.size != (W, H):
        img = img.crop((0, 0, W, H))
    for q in (90, 85, 80, 75, 70):
        img.save(OUT, "JPEG", quality=q, optimize=True, progressive=True)
        if OUT.stat().st_size < MAX_BYTES:
            break

print(f"{OUT} {Image.open(OUT).size} {OUT.stat().st_size // 1024} KB")
