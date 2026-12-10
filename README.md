# MBSE Expert

One study app for the OMG modelling certifications:

- **SysML v1 (OCSMP)**: Model User, Model Builder Fundamental, Intermediate and Advanced
- **SysML v2**: Model User
- **UML 2 (OCUP 2)**: Foundation, Intermediate and Advanced
- **UAF**: Model User

Over 4,700 questions with explanations and spec references. Study sessions use spaced repetition with confidence rating; mock exams use 90 questions weighted by each exam's syllabus and the real time limit.

## About and credits

MBSE Expert is an independent study app. Object Management Group (OMG) has no affiliation with the app and does not endorse it. The practice questions are based on published specifications and contain no official or recalled exam questions. See [About and credits](about.html) for copyright and trademark information and links to the source notices.

## Hosting on GitHub Pages

1. Create a repository and upload everything in this folder (keep the `data` and `icons` folders).
2. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Open the address GitHub shows (for example `https://<user>.github.io/<repo>/`).

The app must be served over http(s); opening `index.html` straight from disk will not load the question files.

## Cloudflare Workers previews

Run the preview deploy command from the repository root, where Wrangler reads `wrangler.jsonc`. The `previews` block is required by `wrangler preview`, even when empty. The configuration assumes the Cloudflare Worker is named `mbse-expert`. The asset allowlist in `.assetsignore` controls which files Cloudflare serves.

Check the deploy configuration locally with `npx --yes wrangler@4.171.1 deploy --dry-run`. Cloudflare Builds can use `npx --yes wrangler@4.171.1 preview` as its preview deploy command to use the same tested CLI version.

## Versioning and releases

**Backup & settings → Versions** shows the app release and the question-bank revision. The release tag captures the complete repository, including the app, question banks, assets and documentation.

1. For each app release, update `APP_VERSION` in `version.js`. Use patch versions for fixes, minor versions for backward-compatible features, and major versions for breaking changes. The service worker uses this same version to refresh the offline cache.
2. When the question banks or exam definitions change, update `version` in `data/meta.json` to the revision date (YYYY-MM-DD). App-only changes keep the existing question-bank revision.
3. Record the changes in [CHANGELOG.md](CHANGELOG.md), commit them, and tag the release commit with the matching app version, for example `v1.0.0`. Push the commit and tag to GitHub.

## On the phone

- **Install:** iPhone, open in Safari, Share, Add to Home Screen. Android, open in Chrome, menu, Install app. Once installed it works offline.
- **Progress** is saved in the browser on the phone after every answer.
- **Backup & settings → Save backup file** writes a `.json` file. On iPhone the share sheet opens; choose *Save to Files*. **Restore from backup file** reads it back, merging with what is on the phone (the more recent progress for each question wins).
- **Move progress with a code** copies the same backup as text, handy for moving between devices.
- **Codes from the old trainers:** backup codes from the four separate trainers can be pasted and restored here.
- A reminder appears on the Study screen after 40 answers if you have not backed up for a week.

## Files

| Path | Purpose |
|---|---|
| `index.html`, `styles.css`, `app.js` | The app |
| `about.html` | Copyright, trademarks and specification credits |
| `data/*.json` | Question banks and exam definitions |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline support and home-screen install |
| `REVIEW.md` | Every question that was corrected or removed during the merge, and why |
