# Checks

Two layers: the starter's Playwright tests prove behaviour (numbers, quiz, deep links, print state, no console errors); `scripts/story-check.mjs` shows what readers see and finds layout problems across window sizes and languages. Then you look.

## Playwright

```bash
npm run test:e2e
```

Runs every spec on the dev server and on the export file, and fails on any page or console error. Adapt the specs to the story first ([build.md](build.md#tests)); a spec still asserting the sample's texts fails for the right reason.

## story-check.mjs

Needs only Node.js and Google Chrome, talking to Chrome over its DevTools protocol - no packages to install. Copy it next to the story or run it from the skill folder; the story must be running (`npm run dev`), or point `--url` at the export file.

| Command   | Does                                                                                                                                                                                        | Key options                                                                                                                 |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `shots`   | Per language, window size and story: the top of the story and every chapter's deep link, loaded fresh and screenshotted; then a walk from top to bottom that finds blocks that never reveal | `--stories a,b` · `--sizes 1440x900,390x844` · `--langs en,de` · `--reduced` · `--out shots` · `--settle 1800`              |
| `print`   | The print layout (`?print`, print media) at A4 width as one tall image to look at, and the PDF Chrome prints from it                                                                        | `--stories` · `--langs` · `--width 794` · `--out shots`                                                                     |
| `preview` | The README preview: crops of chosen elements side by side under a title                                                                                                                     | `--views "id@.story-hero,id/case@.calc"` · `--captions` · `--title` · `--subtitle` · `--logo` · `--size 1280x860` · `--out` |

The chapters come from the page (`section.story-section[id]`); selectors follow the starter and change with `--section`, `--title-selector`, `--nav`, `--reveal`, `--revealed`. `CHROME_PATH` points to another browser binary. Exit code 1 when anything is found.

Run `shots` with **every story**, **both languages** and at least a laptop (1440x900) and a phone (390x844); add a projector (1280x720) when the story is presented. Run `print` on the export file. Then **look at the images**: the script finds geometry, not taste.

## Findings and their fixes

| Finding                                            | Cause                                                                                                 | Fix                                                                                                 |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| the chapter starts …px below the top of the window | Content above changed height after the jump: images without a size, late content, the font            | Give images `width` and `height`; keep the starter's settle logic in `App.tsx`                      |
| the chapter title hides under the navigation       | `scroll-margin-top` smaller than the sticky header and navigation                                     | Raise `scroll-margin-top` on `.story-section` to the header plus navigation height                  |
| the chapter title is below the window              | A tall kicker or intro on a phone, or the jump stopped short                                          | Shorten the intro; check the first finding                                                          |
| no chapter with this id on the page                | A chapter id in `content.ts` without a `Section` of the same id                                       | Align `chapters` and the `Section` ids                                                              |
| block(s) never revealed while scrolling            | A `Reveal` whose element is taller than the window at a high threshold, or one inside a hidden parent | Keep `useInView` thresholds low (0.15 or less); do not nest reveals in hidden tabs                  |
| the page scrolls …px sideways                      | A decoration, a long word or a fixed width wider than a phone                                         | `overflow-x: clip` on the decorated section, `minmax(0, 1fr)` columns, `min-width: 0` on flex items |
| image did not load                                 | A path that bypasses `asset()` or the base URL - works in dev, breaks in the export                   | Build every `public/` path with `asset()`                                                           |
| console error / page error                         | A React key warning, a failed request, a crash on one chapter                                         | Read the message; the Playwright run shows the same with a trace                                    |
| still hidden in print                              | A block without a print state, or a reveal that waits for scrolling                                   | `usePrinting()` in the block ([interactions.md](interactions.md#print))                             |
| the print layout is …px wider than A4              | A fixed width or a wide table                                                                         | Let it wrap in `src/print.css`                                                                      |

## Pitfalls the scripts cannot see

- A number in the text that no longer matches the calculator after an input changed.
- A sample text left behind: "Larkspur", "fictitious" on a real client's story, the sample's sources.
- German text that fits but breaks a word in an ugly place, or a button label cut to one letter on a phone.
- An accent that disappears on white in the PDF; a logo that disappears on the dark header.
- A source dated a year ago for a fast-moving product fact.
- A chart, a photo or an illustration without its credit or its AI note.

## Pitfalls from building stories

- **An effect that returns a value.** `useEffect(() => scrollTo(0, 0), [])` returns a promise in newer browsers; React takes it for a clean-up function and the page goes blank on the next navigation. Put braces around the body.
- **Smooth scrolling under reduced motion.** Jump with `behavior: prefersReducedMotion() ? 'auto' : 'smooth'`, as the starter does - a smooth scroll the reader asked not to see is also slower to check.
- **A high in-view threshold.** A block taller than a short window never reaches 30 % in view and stays invisible; keep thresholds at 0.15 or below.
- **A font the export misses.** When the export shows a system font, a CSS `url()` was resolved against the wrong folder. The starter's exporter resolves it relative to each stylesheet; its font test in `e2e/app.spec.ts` fails when that breaks.
- **Labels cut on a phone.** Bars, chips and buttons with text inside clip long or German labels - put labels next to the bar or in a legend, not inside it.

## Visual review before hand-over

Look at the hero and every chapter on a laptop and a phone in each language, and at the print image: brand and logo right, every block readable and in its final state in print, numbers consistent between text and blocks, labels for illustrative and fictitious content in place, sources dated, no sample content left.
