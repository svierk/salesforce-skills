# Delivery

A story is finished when its reader can open it - online, offline or on paper - and someone else can change it.

## Repository

- **Private** for anything with a client's name, brand, figures or a live bid; delete `.github/workflows/pages.yml` there. Settings like the user's other story or demo repositories ([build.md](build.md#start)).
- Commits and pull requests in the **user's name**; follow their attribution rules (some users want no co-author trailer).
- Keep `node_modules`, `dist`, `export` and test results out of Git; keep licensed fonts out until the user said yes.

## README

In this order:

1. Title and one paragraph: what the story is, for whom, what the reader gets.
2. A note on what is real and what is not: fictitious data, illustrative calculations, AI-generated media, the date the sources were read.
3. **The preview image** - `story-check.mjs preview` with the hero and two or three blocks, saved as `docs/preview.jpg` (around 2400 px wide, under 1 MB).
4. The chapters with their deep links.
5. Run: `npm install`, `npm run dev`, `npm run export`, `npm run pdf`.
6. **Share it** - the table below, with who may receive what.
7. Brand assets and rights - asset, source, licence or permission.
8. Assumptions behind the calculations, when there are any, and the sources.

Regenerate the preview after visible changes.

## Share it

| Readers who …                   | Give them                                                                                                                                                            |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| read it on a laptop             | `npm run export` → `export/<name>.html`: one file with scripts, styles and fonts embedded. A double click opens it offline; the language switch and all blocks work. |
| need it on paper or in a portal | `npm run pdf` → `export/<id>.pdf` per story, `npm run pdf -- --lang de` for German. A4, every chapter on a new page, final values, source URLs in full.              |
| read it on a phone              | A link: GitHub Pages for neutral material, a private host or the company's intranet otherwise. Phones open local HTML files without scripts.                         |
| change it                       | Access to the repository, then `npm install && npm run dev`.                                                                                                         |
| prefer to watch                 | The video walkthrough.                                                                                                                                               |

- **Check what you send:** `story-check.mjs print` on the export file, and open the PDF. `npm run test:e2e` already runs on the export.
- **Rights travel with the file.** The export and the PDF carry the brand's typeface, logos and the client's figures - name the recipients in the hand-over, and never put a client story on a public host.
- **CI prints the PDFs** on every push as an artifact (`story-pdfs`) - handy for a reviewer without Node.

## Bid portals

- Check the portal's limits early: file type (PDF only?), file size, page count, file name rules. Six chapters with a quiz may run longer than allowed - hide the quiz or the checklist in `src/print.css` rather than writing a second story.
- Name the file after the tender's rules, not the story id.
- Evaluators score against criteria: the chapter titles in the tender's words make each answer easy to find in the PDF's outline.
- Interactive blocks are a bonus for evaluators who open the HTML; the PDF must stand on its own.

## Video

A story records well: every chapter is a deep link, `?lang=` picks the language, and with reduced motion every block shows its final state at once. When the Demo Designer is installed, it records a walkthrough; this skill prepares what it needs:

- The chapter deep links in order, and the blocks worth a click per chapter (a lever in the calculator, a step in the roadmap).
- A take per chapter with a fresh load: `?take=<time>&lang=en#<story>/<chapter>`.
- Captions that say the chapter's point, not its title; the numbers in the captions match the calculator's state on screen.
- Brand on the cards: the story's typeface, logo and accent colours from `theme.css`.
- The storyboard in the story's repository (`demo/`), each video version in `docs/demo/<version>/`.

## Hand-over message

Short, in the user's language: the repository link, the export file and the PDFs and who may receive them, the deep links worth knowing, what is real (sources and their date, the client's figures) and what is illustrative or fictitious, open decisions (rights, missing assets), and what was checked (`test:e2e`, `shots` at which sizes and languages, `print`).

## Follow-ups worth offering

- The story in a second language, or for another client - content and brand change, the shell stays.
- A video walkthrough or a teaser for the link.
- A training module after a point of view, for the team that will do the work.
- A clickable prototype of the app the story recommends - the Prototype Pilot builds it.
