# Building on the starter

The [Salesforce Prototype Starter](https://github.com/svierk/salesforce-prototype-starter) is a template repository: Vite, React and TypeScript, no backend, no UI library. Read its README for the current structure - it is the source of truth; this page says how to work with it.

## Start

Prototypes built before the starter had devices or the export catch up by copying `src/asset.ts` and `scripts/export.mjs` from the starter, routing image paths through `asset()` and adding `"export": "npm run build && node scripts/export.mjs"`; the device switch is a port of `App.tsx`, `store.tsx` and the `wide` rules in `styles.css`.

```bash
gh repo create <owner>/<name> --private --template svierk/salesforce-prototype-starter --clone
cd <name> && npm install && npm run dev
```

- Then align the repository with the user's other demo repositories when they name one: `gh repo view <owner>/<repo> --json description,hasWikiEnabled,hasIssuesEnabled,hasProjectsEnabled,mergeCommitAllowed,squashMergeAllowed,rebaseMergeAllowed,deleteBranchOnMerge` and apply the same with `gh repo edit`.
- No `gh` or no network: `git clone` the starter, delete `.git`, `git init`.
- Remove what the customer does not need right away (a screen, the onboarding) - less to adapt, less to check.

## What lives where

| Change                                                      | File                                                |
| ----------------------------------------------------------- | --------------------------------------------------- |
| Brand name, product, edition, image slots                   | `src/brand/brand.ts`                                |
| Colours, font, headline width                               | `src/brand/theme.css` (tokens, `@font-face`)        |
| Logo                                                        | `src/brand/Logo.tsx`; app icon in `public/icon.svg` |
| Records (Account, Asset, Case, chat…)                       | `src/data/records.ts`                               |
| Guides as Knowledge articles                                | `src/data/knowledge.ts`                             |
| Data panel: screen → records, API, SOQL                     | `src/data/inspector.ts` (`blocksFor`, `JUMPS`)      |
| Tabs and screen routing                                     | `src/App.tsx` (`TABS`, `Screen`)                    |
| Devices in the switch, address in the web view              | `devices`, `webHost` in `src/brand/brand.ts`        |
| Files in `public/` from code (images, documents)            | `asset('images/x.jpg')` from `src/asset.ts`         |
| Main click path for the checks                              | `checks/flow.json`                                  |
| View types, deep links, scripted replies, request lifecycle | `src/store.tsx`, `advisorReply` in `records.ts`     |
| Screens                                                     | `src/screens/*.tsx`                                 |
| Layout and components                                       | `src/styles.css` - change only for new patterns     |

## Screens

- **Rename before rewriting.** The sample tabs (Home, asset, guides, advisor) cover most customer apps: rename the tab, the screen and the view type (for example `asset` → `device`, `advisor` → `care manager`) and change the content.
- **New screen:** add the view to the `View` type and `fromHash` in `store.tsx`, route it in `App.tsx`, add a block to `inspector.ts` and a jump to `JUMPS`, a deep link to the check list - and its tablet and web layout when those devices are on ([devices.md](devices.md#building-screens-for-tablet-and-web)).
- **Images through `asset()`.** Paths built at runtime are invisible to the build; `asset()` lets the single-file export embed them. A plain `/images/x.jpg` works in the browser and breaks in the export.
- **Patterns in the starter**, reuse them before writing new ones: hero photo with overlay, journey timeline with countdown, tiles, list rows with swatches and codes, headline stats, accordion spec table, photo stage with view switch, gallery with lightbox, search with category chips, article with notes and warnings, chat with typing indicator and quick replies, bottom sheet with options, request cards with a status bar, toasts, onboarding with invitation, OTP and biometric step.
- **Language.** All UI text in the customer's language, including dates (`toLocaleDateString` with the locale), scripted replies and the panel's labels.
- **Dates.** The starter fixes "today" (`DEMO_TODAY`) so countdowns and screenshots stay stable; set it to the presentation day.
- **Scripted replies.** Keyword rules in the customer's language for the questions the audience will ask; a polite default for everything else.

## Presenting

- **Laptop:** the device and the panel side by side; the switch in the header changes between phone, tablet and web; the presenter tab jumps between screens and resets the demo; deep links (`?device=tablet#asset/specs`) work in the URL.
- **Phone or tablet in hand:** `npm run dev` binds to the network; open the shown address on the device in the same Wi-Fi and add it to the home screen - it runs full screen like an app, without the desktop stage.
- **Colleagues:** `npm run export` - see [delivery.md](delivery.md#share-it).
- **Hosting:** neutral material can go to GitHub Pages; a prototype in a customer's brand stays local or on private hosting.
