#!/usr/bin/env python3
"""The downloadable CV is the approved 1-page PDF in public/cv/.

Do not regenerate an older multi-page CV here: that would overwrite the
approved file used by the DE and EN download links.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CV = ROOT / "public" / "cv" / "Morteza_Poudat_CV_EN.pdf"


def main() -> None:
    if not CV.is_file():
        raise SystemExit(f"Missing approved CV: {CV}")
    print(f"Approved CV is in place: {CV.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
