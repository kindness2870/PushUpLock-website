# PushUpLock website

This folder is the repository root. The editable source lives here. The generated `docs/` folder is the GitHub Pages site for [PushUpLock](https://kindness2870.github.io/PushUpLock-website/). No app project, package installation or external build service is required.

## Upload and preview

- For a browser upload, select this folder’s **contents** so `build.mjs`, `articles.json`, `assets/` and `docs/` are at the top level. On Mac, press Command–Shift–Period to see hidden files. Check for `.gitignore`, `.nojekyll` and `docs/.nojekyll`.
- The intended [Pages source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) is the **main** branch and **/docs** folder. No workflow is needed.
- With Python 3, run `python3 preview.py` from this folder. Open [the project preview](http://127.0.0.1:8744/PushUpLock-website/) or [the root preview](http://127.0.0.1:8744/). Both serve only `docs/`. Stop with Control-C.

## Update the site

Use Node 22. Edit the page templates, FAQ, tool definitions, rating and App Store link in `build.mjs`. Edit styles, tool behavior and media in the root `assets/`. The silent portrait H.264 video starts with the app lock screen, shows a standard workout, then returns to the lock screen before Bootcamp. The loop restarts after Bootcamp. Each lock screen lasts 1.5 seconds. If replacing it, also update `poster.jpg` and `social.jpg`.

Run `node build.mjs` from the repository root. This refreshes the portable root pages and the production copy in `docs/`. Preview your changes, then include both the updated source and regenerated files in your next upload. GitHub Pages serves the files in `docs/` directly and never runs this script. Avoid editing generated HTML by hand.

## Add an article

Open `articles.json`. It starts with an empty array. Add an object inside the brackets for each real article, newest first. Separate objects with a comma. Use four fields.

- `slug` is a unique lowercase URL segment using letters, digits and single hyphens.
- `title` is the headline.
- `summary` is a short description for the index and search results.
- `paragraphs` is an array of plain text strings, one per paragraph.

Run `node build.mjs` and check the Blog page and the new article at `blog/<slug>/`. The first article automatically removes the blog index’s noindex directive and adds the index and article to the sitemap. If removing an article or changing a slug, also remove the old generated article directory under both `blog/` and `docs/blog/` locally and in the repository. A web upload does not delete old files.

## Change the public address later

When a new domain is ready, change `SITE_URL` near the top of `build.mjs` to the full public HTTPS base, with a trailing slash. Use the domain root if the site moves to the root. Keep a project path only if it remains part of the public URL. Run `node build.mjs` again. For a single test build you can pass the complete URL as an argument instead. Domain and DNS setup are separate. No CNAME file is included.

Check the regenerated canonical tags, sharing URLs, structured data, `docs/llms.txt`, `docs/sitemap.xml` and `docs/robots.txt`. The project copy of robots.txt allows crawling and points to the sitemap. [Crawlers read robots.txt at the host root](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt), so the project cannot control the policy at kindness2870.github.io/robots.txt. On a dedicated domain served at the root, this file will be in the correct location. After launch, submit the active sitemap URL to Google Search Console.
