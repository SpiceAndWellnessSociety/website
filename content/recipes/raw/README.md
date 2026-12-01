# Raw recipe import

Untouched source data. Don't edit these files; cleaned data lives in `../recipes.json` and every change is logged in `../CLEANING.md`.

- `site-recipes.json`: all 43 records from https://sawscookbook2025.vercel.app/, imported 2026-11-28. The site has no API; the records are a hardcoded array in its page bundle (`/_next/static/chunks/app/page-add074100808273d.js`). They were read by parsing that file, without running it. `tags` is the site's own comma split of the form answers (which breaks options that contain commas), and `imageUrl` is what the site showed: a recipe photo. For some recipes the site picks the photo by the submitter's name (e.g. `/ompatel.webp`); those are food photos too.
- The 2025 cookbook PDF (https://drive.google.com/file/d/1SM0jxP9--MzBNRgPkKdXUt7hucmeCyyK/view) isn't copied here. Its pages are in the repo as the flipbook images, `public/cookbook/2025/NN.webp`. Printed page *n* is image *n* + 3; for example, page 2 is `05.webp`.
