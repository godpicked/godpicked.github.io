# Godpicked support

The player support page for Godpicked, live at https://godpicked.github.io/

- `answers.js`: every question and answer, and the support email address
- `index.html`, `style.css`, `site.js`: the page itself
- `img/`, `fonts/`: game art, and the fonts with their licences (SIL Open Font License)

Anything pushed to `main` goes live by itself.

When you change a `.css` or `.js` file, raise its `?v=` number in `index.html`. Browsers keep old copies for a while, and a new page with an old script breaks the form.
