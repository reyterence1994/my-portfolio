"""Make the public resume: a copy of the original PDF with the phone number removed.

Usage: python3 scripts/make-resume.py <original.pdf>   (needs: pip install pymupdf)
The original stays out of this repository because it contains the phone number.
"""
import re
import subprocess
import sys

import pymupdf

OUT = "public/Rey-Terence-Egoc-Resume.pdf"
PHONE = re.compile(r"\+63[\d ]+\| ")

doc = pymupdf.open(sys.argv[1])
page = doc[0]
spans = [s for b in page.get_text("dict")["blocks"] for line in b.get("lines", []) for s in line["spans"]]
matches = [s for s in spans if PHONE.search(s["text"])]
if len(matches) != 1:
    sys.exit(f"Expected the phone number on one line, found {len(matches)}")
old = matches[0]
text = PHONE.sub("", old["text"]).strip().rstrip("|").strip()

# Redaction deletes the text itself, not just what is visible.
page.add_redact_annot(pymupdf.Rect(old["bbox"]))
page.apply_redactions()

font_file = subprocess.check_output(["fc-match", "-f", "%{file}", "Carlito:style=Regular"], text=True)
font = pymupdf.Font(fontfile=font_file)
x = (page.rect.width - font.text_length(text, old["size"])) / 2
writer = pymupdf.TextWriter(page.rect)
writer.append((x, old["origin"][1]), text, font=font, fontsize=old["size"])
writer.write_text(page)

doc.set_metadata({"title": "Rey Terence Egoc, resume", "author": "Rey Terence Egoc"})
doc.subset_fonts()
doc.save(OUT, garbage=4, deflate=True)
print(f"Wrote {OUT}: {text}")
