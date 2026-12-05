# Building on the starter

The [Salesforce Story Starter](https://github.com/svierk/salesforce-story-starter) is a template repository: Vite, React and TypeScript, no backend, no UI library. Read its README for the current structure and scripts - it is the source of truth; this page says how to work with it.

## Start

```bash
gh repo create <owner>/<name> --private --template svierk/salesforce-story-starter --clone
cd <name> && npm install && npm run dev
```

- Align the repository with the user's other story or demo repositories when they name one: `gh repo view <owner>/<repo> --json description,hasWikiEnabled,hasIssuesEnabled,hasProjectsEnabled,mergeCommitAllowed,squashMergeAllowed,rebaseMergeAllowed,deleteBranchOnMerge` and apply the same with `gh repo edit`.
- **Private repository: delete `.github/workflows/pages.yml`.** It publishes the story to GitHub Pages on every push - right for neutral material only.
- No `gh` or no network: `git clone` the starter, delete `.git`, `git init`.
- Keep the sample that matches the format as the pattern for the new story (`larkspur-pov` for a point of view or a bid page, `devops-basics` for a training or a pre-read); delete the other once the new story stands, together with its e2e spec.

## What lives where

| Change                                        | File                                                                 |
| --------------------------------------------- | -------------------------------------------------------------------- |
| Name, header context, home page texts, footer | `src/brand/brand.ts`                                                 |
| Colours, font, print colours                  | `src/brand/theme.css`                                                |
| Logo                                          | `src/brand/Logo.tsx`; favicon in `public/icon.svg`                   |
| The stories on the home page, their order     | `src/stories/index.ts`                                               |
| A story's kind, title, summary, card facts    | `src/stories/<id>/index.ts`                                          |
| Every text of a story                         | `src/stories/<id>/content.ts`                                        |
| Which blocks a chapter shows, in which order  | `src/stories/<id>/Story.tsx`                                         |
| Tags above parts, story kinds                 | `src/kit/tags.ts`, `src/stories/types.ts`                            |
| UI strings of the shell and the kit           | `src/i18n.tsx` (`ui`)                                                |
| Files in `public/` from code                  | `asset('images/x.jpg')` from `src/asset.ts` - the export embeds them |

## Write a story

1. Copy the sample folder to `src/stories/<id>/`, set `id` in `Story.tsx`, the kind and texts in `index.ts`, and add it to `src/stories/index.ts`. With a single story in the list the home page opens it directly.
2. Write `content.ts` from the storyline: `hero`, `chapters` (id, title, short title for the navigation), one object per chapter with its kicker, intro and the inputs of its blocks, `quiz` if any, `sources`.
3. Arrange `Story.tsx`: one `Section` per chapter with the chapter's id, one `Part` per block with its tags, title and intro. Section ids are the deep links (`#<story>/<chapter>`) - short, lowercase, stable.
4. Keep logic next to its text: a calculator's `compute` function and its assumptions live together in `content.ts`, so the text, the calculator and the test agree.

## Languages

Every text is `{ en, de? }` - English required, German optional with English as fallback. `?lang=de`, the switch in the header and the browser language pick it; the choice is remembered.

- **One language only:** fill `en` (or write the client's language into `en`) and remove the switch from `App.tsx`.
- **Another language:** add it to `locales`, to the `Localized` type and to `ui` in `src/i18n.tsx`; TypeScript then shows every UI string that is missing.
- Numbers and currencies go through `toLocaleString(locale)` - "29,640" in English, "29.640" in German.

## Deep links

`#<story>` opens a story, `#<story>/<chapter>` a chapter. Use them in mails, slides, the README and the video storyboard. The starter re-aims a deep link while the font and the chapters above settle, and stops as soon as the reader scrolls - a page that changes chapter heights after load (images without a size, late content) still needs `story-check.mjs shots` to confirm the landing.

## Tests

The starter's Playwright specs run twice - on the dev server and on the export file - and fail on any console error.

- `e2e/app.spec.ts` checks the shell: home page, language, font, deep links on desktop and phone, no sideways overflow, reduced motion. Replace the sample story ids and texts in it with the new story's.
- `e2e/<story>.spec.ts` per story: the chapters in order, the calculator's exact results lever by lever (and one in German), the self-check's bands, the quiz from start to result. Copy the sample's spec as the pattern.
- `e2e/print.spec.ts` checks the print state; point it at the new story.

Run `npm run test:e2e` after each chapter, not only at the end.
