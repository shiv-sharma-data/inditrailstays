# IndiTrail Stays website

Live at https://inditrailstays.com (hosted free on GitHub Pages).

## Making changes

| To change… | Edit this |
|---|---|
| Any text: stay descriptions, highlights, amenities, FAQs, nearby places | `assets/js/data.js` |
| WhatsApp / phone / email / Instagram (empty = hidden) | top of `assets/js/data.js` |
| Home page headline, intro paragraph, ribbon text | `index.html` |
| Colours, fonts, spacing | top of `assets/css/style.css` (`:root` variables) |
| Logo / favicon | `assets/img/brand/` (keep the same file names) |
| Photos | put originals in `../photos/stay1..3`, set the order in `../tools/process_images.py`, then run it |

Pages: `index.html` (home), `skyluxe.html`, `sunluxe.html`, `cinema-suite.html`.
Each stay page is built from its entry in `data.js`, so you only edit text in one place.

To preview locally, just double-click `index.html`.
