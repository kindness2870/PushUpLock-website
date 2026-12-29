# PushUpLock website

This folder is the repository root. The editable source lives here. The generated `docs/` folder is the GitHub Pages site for [PushUpLock](https://pushuplock.com/). No app project, package installation or external build service is required.

## Upload and preview

- For a browser upload, select this folder’s **contents** so `build.mjs`, `content/`, `assets/` and `docs/` are at the top level. On Mac, press Command–Shift–Period to see hidden files. Check for `.gitignore`, `.nojekyll` and `docs/.nojekyll`. Keep `docs/CNAME`, which holds the custom domain.
- The [Pages source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) is the **main** branch and **/docs** folder. No workflow is needed.
- With Python 3, run `python3 preview.py` from this folder. Open [the preview](http://127.0.0.1:8744/), which matches the live site at the domain root. It serves only `docs/`. Stop with Control-C.

## Update the site

Use Node 22. Edit the text in `content/`, the page templates in `build.mjs`, and styles, tool behavior and media in the root `assets/`.

- `content/en.mjs` and `content/es.mjs` hold the English and Spanish copy: menus, homepage, reviews, FAQ and tools. They have the same shape. Change both.
- `content/guides/` holds the focused pages, such as Bootcamp Mode and the comparisons. `content/blog/` holds the articles.
- `assets/tools.js` has its own English and Spanish text at the top.

Run `node build.mjs` from the repository root. This refreshes the portable root pages and the production copy in `docs/`. The build stops if two pages share a URL or a link points to a missing page. Preview your changes, then include both the updated source and regenerated files in your next upload. GitHub Pages serves the files in `docs/` directly and never runs this script. Avoid editing generated HTML by hand.

### Media

- `pushuplock.mp4` is the silent portrait H.264 video on the English homepage. `pushuplock-es.mp4` is the Spanish one. Both start with the app lock screen, show a standard workout, then return to the lock screen before Bootcamp. Each lock screen lasts 1.5 seconds. If replacing it, also update `poster.jpg` and `social.jpg`, or `poster-es.jpg` and `social-es.jpg`. Keep it near 900 kbps (about 3 MB). Lower rates smear the small text.
- `locked.jpg`, `reps.jpg` and `unlocked.jpg` are the step pictures. The Spanish pages use the same names ending in `-es`. Each language lists its own media at the top of `content/en.mjs` and `content/es.mjs`.
- `paint.webp` is the red background texture.
- `headline.svg` and `headline-es.svg` are the homepage headlines, drawn as shapes.
- `qr.svg` and `qr-es.svg` hold tracked App Store links. They only show on computers.

### Facts to keep current

The comparison pages quote ratings, features and phones from the other apps' store listings, with the date they were checked. Recheck them now and then and update the date. The reviews are real five-star App Store reviews in the reviewers' own words. The Spanish ones are translations and say so. Prices are left out on purpose because they vary by country.

## Download tracking

Every download button uses an App Store campaign link named after its page, such as `website-home` or `website-push-up-timer`. See the results in App Store Connect under Analytics, Acquisition, Campaigns. Apple shows a campaign once at least five people have installed from it. Spanish pages use names that start with `website-es-`, and the QR codes use `website-qr` and `website-es-qr`. The `tracked` function in `build.mjs` builds the links.

## Add a guide or article

Create two files with the same name, one per language: `content/blog/my-article.en.md` and `content/blog/my-article.es.md`. Use `content/guides/` for a focused page. Start with these lines, then a blank line, then the text.

```
slug: my-article
title: The title for search results
heading: The headline on the page, with *red words* between asterisks
summary: One or two sentences for search results and cards.
date: 2026-12-29
```

- `slug` is the URL, in that file's language. Use lowercase letters, digits and single hyphens.
- `updated`, `nav` (a short name for cards), `image` and `alt` are optional.
- The author is always David. Change `AUTHOR` in `build.mjs` to use another name.
- In the text, use `## Heading`, `### Question`, `- item`, `1. step`, `**bold**` and tables with `|`.
- Link to other pages with `[words](@bootcamp-mode)`. The name after `@` is the file name without the language, or an English tool URL such as `push-up-timer`. The link goes to the same language automatically.
- `{{download}}` adds the App Store button. `{{image reps.jpg|Description}}` adds a phone screenshot.
- Questions under `## FAQ` (or `## Preguntas frecuentes`) also go into the page's structured data.

Run `node build.mjs`. The blog, menus and sitemap update themselves. If you remove a page or change its slug, delete the old folder at the top level and under `docs/`.

## Public address

The site is live at [pushuplock.com](https://pushuplock.com/). The `www` address and the old [GitHub Pages address](https://kindness2870.github.io/PushUpLock-website/) redirect there. Two files hold the domain:

- `SITE_URL` near the top of `build.mjs` sets the canonical tags, sharing URLs, structured data and sitemap.
- `docs/CNAME` tells GitHub Pages which domain to serve. The build leaves this file alone. Do not delete it.

To move to another domain, set up its DNS and change the custom domain in the repository’s Pages settings, which updates `docs/CNAME`. Then change `SITE_URL` to the full public HTTPS base, with a trailing slash, and run `node build.mjs` again. For a single test build you can pass the complete URL as an argument instead.

Check the regenerated canonical tags, sharing URLs, structured data, `docs/llms.txt`, `docs/sitemap.xml` and `docs/robots.txt`. [Crawlers read robots.txt at the host root](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt), and this site is served there, so `docs/robots.txt` applies. It allows crawling and points to the sitemap. Submit the active sitemap URL to Google Search Console.
