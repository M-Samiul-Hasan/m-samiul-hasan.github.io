# m-samiul-hasan.github.io

Personal academic website of Mohammad Samiul Hasan. Plain HTML, CSS and JavaScript, served by GitHub Pages. No build step.

## Files

- `index.html`: page layout, search-engine tags and the security policy.
- `style.css`: all styling.
- `data.js`: all content. This is the only file you need to edit to update the site.
- `app.js`: renders the content, filters and detail pages.
- `img/`: pictures and the line-follower video.
- `vendor/fontawesome/`: the icon font, served from this site (Font Awesome Free 6.5.1, see its LICENSE.txt).
- `content/`: favicon and the CV PDF (`content/CV-Mohammad_Samiul_Hasan.pdf`).
- `robots.txt`, `sitemap.xml`: help search engines find the site.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.

## Updating the site

Edit `data.js`:

- `SITE`: bio, interests, email, links and the CV file path.
- `RESEARCH`, `PROJECTS`, `PAPERS`: one entry per item. Copy an entry to add a new one.
  - `cat` picks the filter it appears under.
  - `featured: true` puts it on the home page.
  - A document without a `url` shows as "coming soon". Add the `url` once the file is in the repo, for example `content/papers/my-paper.pdf`.
- `CV`: education, experience, skills and certifications.

If you change the bio in `data.js`, change the same text in the home section of `index.html` too. It is written there so search engines can read it without running scripts.

Replace `content/CV-Mohammad_Samiul_Hasan.pdf` with an updated CV to update the download button.
