# Interactive blocks

A block earns its place when the reader learns something by using it that they would skim past as text. One block per part at most; a chapter of only text is fine when the text is the point.

The kit's components live in `src/kit/` of the starter - read their props there; this page says when each one pays off and how to fill it.

## Choosing a block

| The reader should …                          | Block            | Fill it with                                                                                     |
| -------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------ |
| see what something is worth on their numbers | `Calculator`     | 3-5 inputs at the client's or plausible values, 2-3 levers the recommendation changes, a formula |
| feel the difference a change makes           | `Compare`        | 3-4 examples, each a concrete before and after in one or two sentences, and what stays the same  |
| find out where they stand                    | `Assessment`     | 4-6 dimensions × 3-4 levels, described by what one observes, and 3 bands with a next step each   |
| see the whole of something with many parts   | `FilterMap`      | 9-15 short items in 3-4 groups - pains, practices, capabilities                                  |
| follow a process or a plan                   | `Steps`          | 3-6 steps with a title, a short meta line (a role, a period) and 2-3 points each                 |
| take something away to do                    | `Checklist`      | 4-6 small actions that fit in a week, each with one sentence of how                              |
| remember a few points or numbers             | `Cards`, `Stats` | 3-4 items; every `Stat` with its source line                                                     |
| check what they learned                      | `Quiz`           | 3-5 questions, one right answer each, and the reason behind it                                   |

Avoid two blocks of the same kind in a row, and the same block in every chapter - variety keeps readers scrolling.

## Filling blocks well

- **Calculator.** Start values are the case the text talks about, so the result the reader sees first matches the sentence above it. Each lever's effect is written in `assumptions`, which stays visible under the result and in the PDF. Formats come from `toLocaleString`, so a euro in German reads "29.640 €".
- **Compare.** The before is recognisable, not a caricature; the after is achievable. The note says what stays the same - readers trust a change that does not promise everything.
- **Assessment.** Levels describe what one sees in the team ("releases need a weekend"), not judgments ("immature"). Bands end with a next step, not a grade. Nothing is stored or sent - say so if readers might worry.
- **FilterMap.** Items are two to four words with an icon; the groups are the point. A map of 30 items is a list.
- **Steps.** For a roadmap, the meta line is the period ("Month 1-2"); for a process, the role. The first step is open on load.
- **Checklist.** Give every checklist its own `storageKey` - progress stays in the reader's browser, keyed by it.
- **Quiz.** Wrong answers are plausible misunderstandings from the chapter, not jokes. The reason teaches; write it for the reader who got it wrong.

## Print

The PDF and the browser's print dialog render every block in its final state - `usePrinting()` from `src/kit/motion.tsx` is true with `?print` and between `beforeprint` and `afterprint`:

| Block        | In print                                                   |
| ------------ | ---------------------------------------------------------- |
| `Calculator` | The starting case with its result and assumptions          |
| `Compare`    | Every example as a before-and-after list                   |
| `Steps`      | Every step open                                            |
| `Quiz`       | Every question with the right answer marked and its reason |
| `Stats`      | Final values, no count-up                                  |
| Reveals      | Visible from the start                                     |

## A new block

When no block fits, write one in `src/kit/` on the pattern of the others:

- Texts as `Localized` props, UI strings from `useLocale().t`, numbers through `toLocaleString(locale)`.
- Wrap it in `Reveal`, and give it a **print state** with `usePrinting()` - or the PDF shows an empty box or a half-open widget.
- A **phone layout**: one column under 720 px, nothing wider than the screen, touch targets of at least 44 px.
- **Reduced motion**: no animation that carries meaning; the final state at once.
- Styles in `src/kit/kit.css` with the theme's tokens only - no colours of its own, so a rebrand reaches it.
- A Playwright test that uses it and checks its result, and its print state in `e2e/print.spec.ts`.
