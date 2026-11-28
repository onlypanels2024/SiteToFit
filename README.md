# SiteToFit

The live site and app: https://siteto.fit — published from `main` by GitHub Pages.

## What is where

| Folder | What it holds |
|---|---|
| `src/` | **The app's source.** Edit here, then run `./build.sh`. |
| `app/` | The built app the browser downloads. Produced by `build.sh` — don't edit by hand. |
| `tools/email-service/` | The server: Firebase functions, security rules, storage rules. |
| `android/` | The Android app (Tap to Pay), built by GitHub Actions. |
| `tests/` | Browser tests that drive the app in test mode and take screenshots. |
| `index.html`, `video/`, `img/` … | The public website. |

## Building

```
npm i -g esbuild        # once
./build.sh
```

Then serve the folder and open `/app/?test` for test mode (owner@test.mt / test1234).

## The rule

**Everything we write lives in this repository — source included, not just the built output.**

In November 2026 the app's source was lost because only `app/` had ever been committed and the working
machine was replaced. `src/` was recovered from the shipped build: it is complete and behaves identically,
but the short variable names come from the old minifier. Rename and comment as each part is worked on.

Nothing useful gets deleted without asking first.

## Deploying the server

From Cloud Shell:

```
cd ~/SiteToFit && git pull && cd tools/email-service && npx -y firebase-tools@15 deploy --only functions,firestore:rules,storage --project sitetofit
```
