# PushUpLock website

This folder is the repository root. The editable source lives here. The generated `docs/` folder is the GitHub Pages site for [PushUpLock](https://pushuplock.com/). No app project, package installation or external build service is required.

## Upload and preview

- For a browser upload, select this folder’s **contents** so `build.mjs`, `articles.json`, `assets/` and `docs/` are at the top level. On Mac, press Command–Shift–Period to see hidden files. Check for `.gitignore`, `.nojekyll` and `docs/.nojekyll`. Keep `docs/CNAME`, which holds the custom domain.
- The [Pages source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) is the **main** branch and **/docs** folder. No workflow is needed.
- With Python 3, run `python3 preview.py` from this folder. Open [the preview](http://127.0.0.1:8744/), which matches the live site at the domain root. It serves only `docs/`. Stop with Control-C.

## Update the site

Use Node 22. Edit the page templates, FAQ, tool definitions, rating and App Store link in `build.mjs`. Edit styles, tool behavior and media in the root `assets/`. The silent portrait H.264 video starts with the app lock screen, shows a standard workout, then returns to the lock screen before Bootcamp. The loop restarts after Bootcamp. Each lock screen lasts 1.5 seconds. If replacing it, also update `poster.jpg` and `social.jpg`. The step 2 picture is a separate file, `reps.jpg`, so changing the poster doesn't affect it.

Run `node build.mjs` from the repository root. This refreshes the portable root pages and the production copy in `docs/`. Preview your changes, then include both the updated source and regenerated files in your next upload. GitHub Pages serves the files in `docs/` directly and never runs this script. Avoid editing generated HTML by hand.

## Download tracking

Every download button uses an App Store campaign link named after its page, such as `website-home` or `website-push-up-timer`. See the results in App Store Connect under Analytics, Acquisition, Campaigns. Apple shows a campaign once at least five people have installed from it. The `tracked` function in `build.mjs` builds the links.

## Add an article

Open `articles.json`. It starts with an empty array. Add an object inside the brackets for each real article, newest first. Separate objects with a comma. Use four fields.

- `slug` is a unique lowercase URL segment using letters, digits and single hyphens.
- `title` is the headline.
- `summary` is a short description for the index and search results.
- `paragraphs` is an array of plain text strings, one per paragraph.

Run `node build.mjs` and check the Blog page and the new article at `blog/<slug>/`. The first article automatically removes the blog index’s noindex directive and adds the index and article to the sitemap. If removing an article or changing a slug, also remove the old generated article directory under both `blog/` and `docs/blog/` locally and in the repository. A web upload does not delete old files.

## Public address

The site is live at [pushuplock.com](https://pushuplock.com/). The `www` address and the old [GitHub Pages address](https://kindness2870.github.io/PushUpLock-website/) redirect there. Two files hold the domain:

- `SITE_URL` near the top of `build.mjs` sets the canonical tags, sharing URLs, structured data and sitemap.
- `docs/CNAME` tells GitHub Pages which domain to serve. The build leaves this file alone. Do not delete it.

To move to another domain, set up its DNS and change the custom domain in the repository’s Pages settings, which updates `docs/CNAME`. Then change `SITE_URL` to the full public HTTPS base, with a trailing slash, and run `node build.mjs` again. For a single test build you can pass the complete URL as an argument instead.

Check the regenerated canonical tags, sharing URLs, structured data, `docs/llms.txt`, `docs/sitemap.xml` and `docs/robots.txt`. [Crawlers read robots.txt at the host root](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt), and this site is served there, so `docs/robots.txt` applies. It allows crawling and points to the sitemap. Submit the active sitemap URL to Google Search Console.
