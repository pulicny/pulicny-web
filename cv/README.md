# CV

`cv.html` is the source of the downloadable CV (two A4 pages, English). Edit the text there,
then rebuild the PDF from the project root:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu \
  --no-pdf-header-footer --virtual-time-budget=6000 \
  --print-to-pdf="$PWD/assets/Peter_Ulicny_CV_2026.pdf" "file://$PWD/cv/cv.html"
```

The website links to `assets/Peter_Ulicny_CV_2026.pdf`. Project descriptions are kept
generic on purpose: no customer names, internal project names or site locations.
Each page has a fixed height and hides what does not fit, so after adding text check that
the last project on page 1 is still complete; if not, move a project block to page 2.
