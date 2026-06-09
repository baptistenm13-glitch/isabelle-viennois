# Isabelle Viennois

A single-page showcase for the late French painter **Isabelle Viennois (1946–2017)** — *"From chaos to the emergence of structure."*

Built as a static site so anyone can edit it: one `index.html`, one `styles.css`, one `script.js`, an `images/` folder. No build step, no frameworks.

## Local preview

Double-click `index.html`, or:

```bash
# any tiny static server works, e.g.
python -m http.server 8000
```

## Deploy on Vercel

The site is a flat static project — Vercel autodetects it. No build command, no framework preset needed. The included `vercel.json` ships sensible defaults.

## Editing checklist

| What | Where |
| --- | --- |
| Photos (hero, portrait, 6 works) | replace files in `images/` |
| Titles / dates / dimensions / definitions | the 6 `<li class="work">` blocks in `index.html` |
| Prices | search `<p class="work__price">` in `index.html` |
| Contact email | 3 places in `index.html` + `RECIPIENT_EMAIL` in `script.js` |

Every editable spot is marked with an `<!-- EDIT: … -->` comment.

## Credits

All paintings © the artist's estate. Site built with care.
