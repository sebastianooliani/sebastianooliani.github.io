# Personal website

Static site served by GitHub Pages at https://sebastianooliani.github.io/.

## Structure

- `index.html` and the other `*.html` files: one file per page.
- `nav.js`: the navigation bar shared by all pages. To add, remove or rename a page,
  edit the list at the top of this file; each page only contains
  `<nav id="site-nav"></nav><script src="nav.js"></script>`.
- `style.css`: styles for every page.
- `images/`: photos, logos and `favicon.svg`.

## New page checklist

1. Copy an existing page, change its `<title>`, `description` and `og:*` meta tags.
2. Add it to the list in `nav.js`.

## Preview locally

Open `index.html` in a browser, or run `python -m http.server` in this folder
and visit http://localhost:8000.
