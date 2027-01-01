"""Make the public resume: a copy of the original PDF with the phone number removed.

Usage: python3 scripts/make-resume.py <original.pdf> ["old text=new text" ...]   (needs: pip install pymupdf)
Each "old text=new text" also replaces wording that should stay private. Both must fit on one line of the resume.
The original stays out of this repository because it contains the phone number.
"""
import re
import subprocess
import sys

import pymupdf

OUT = "public/Rey-Terence-Egoc-Resume.pdf"
PHONE = re.compile(r"\+63[\d ]+\| ")

doc = pymupdf.open(sys.argv[1])
font_file = subprocess.check_output(["fc-match", "-f", "%{file}", "Carlito:style=Regular"], text=True)
font = pymupdf.Font(fontfile=font_file)


def rewrite(matches, change, centered=False):
    """Replace the one line that matches. Redaction deletes the old text itself, not just what is visible."""
    found = [
        (page, span)
        for page in doc
        for block in page.get_text("dict")["blocks"]
        for line in block.get("lines", [])
        for span in line["spans"]
        if matches(span["text"])
    ]
    if len(found) != 1:
        sys.exit(f"Expected one matching line, found {len(found)}")
    page, span = found[0]
    text = change(span["text"]).strip()
    page.add_redact_annot(pymupdf.Rect(span["bbox"]))
    page.apply_redactions(graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
    x = (page.rect.width - font.text_length(text, span["size"])) / 2 if centered else span["origin"][0]
    writer = pymupdf.TextWriter(page.rect)
    writer.append((x, span["origin"][1]), text, font=font, fontsize=span["size"])
    writer.write_text(page)
    print(text)


rewrite(PHONE.search, lambda t: PHONE.sub("", t).strip().rstrip("|"), centered=True)
for pair in sys.argv[2:]:
    old, new = pair.split("=", 1)
    rewrite(lambda t: old in t, lambda t: t.replace(old, new))

doc.set_metadata({"title": "Rey Terence Egoc, resume", "author": "Rey Terence Egoc"})
doc.subset_fonts()
doc.save(OUT, garbage=4, deflate=True)
