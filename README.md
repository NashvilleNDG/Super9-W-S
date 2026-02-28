# Super 9 Wine & Spirits

Static clone of super9winespirits.com with the provided logo and screenshot colors.

## Run locally

Open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
# or: npx serve .
```

## Logo

The site uses **images/logo.png** for the header, slogan, and footer. To use your Super 9 logo:

1. Copy your logo file into the `images` folder.
2. Name it **logo.png** (or change the three `src="images/logo.png"` in `index.html` to your filename).

If the image is missing, the text logo (“super 9” / “wine & spirits”) is shown. See `images/README.md` for the asset path from Cursor if you need to copy the logo from there.

## Colors (from screenshot)

- **Navy (header/banner/footer):** `#24338A`
- **Red (button, links, accents):** `#E61919`
- **ORDER ONLINE button:** Red with white border

## Structure

- `index.html` – Single page with all sections
- `css/styles.css` – Layout and screenshot colors
- `js/main.js` – Logo load/fallback, FAQ accordion, scroll to top
- `images/` – Add logo.png and optional photos (see images/README.md)
