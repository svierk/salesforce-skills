---
name: salesforce-story-smith
description: 'Builds interactive explainers, points of view, training modules, bid pages and workshop pre-reads as one web page per story - chapters to read and try out, with business-case calculators, before-and-after sliders, self-checks, filter maps, steps, checklists and a quiz - in a neutral, the own company''s or a client''s brand, with facts from dated sources and illustrative numbers labelled, checked with scripted screenshots per chapter, window size and language, and handed over as a repository, a single HTML file that opens offline and an A4 PDF for bid portals. TRIGGER when: someone asks for an interactive explainer, a point of view (POV) or position paper, a training module or enablement page, a bid or tender page, a workshop pre-read or a page readers can try out - for a team, a client, a pitch or a bid; turning a slide deck, a whitepaper, a concept paper or notes into such a page; adding a calculator, a self-check, a quiz, a second language, a PDF or an offline file to one; rebranding, extending or fixing such a story. DO NOT TRIGGER when: a clickable app prototype on Salesforce-shaped data - that is the Prototype Pilot; recording a demo video - that is the Demo Designer; slide decks in PowerPoint or as HTML slides; a plain document, report or Word file without interaction; a production website, an LMS package (SCORM) or an Experience Cloud site.'
license: MIT
---

# Salesforce Story Smith

Helps consultants, presales, architects and enablement leads turn what they know into a page people read to the end: a point of view for a client, a training module for a team, a bid page, a workshop pre-read. Each story is one web page with chapters - a hero that says what the reader gets, then situation, insight and what it means, with something to try in each chapter: a calculator on the reader's numbers, a before-and-after slider, a self-check, a quiz. It goes out as a link, as one HTML file that opens offline, and as an A4 PDF.

Everything starts from the [Salesforce Story Starter](https://github.com/svierk/salesforce-story-starter), a template repository with the whole shell: story page and chapter navigation, the interactive kit, two languages, deep links, a print layout in which every block shows its final state, the single-file export, a PDF script and Playwright tests. The work is storyline, content and brand - not the shell. `scripts/story-check.mjs` reads the result through the installed Chrome: every chapter's deep link per window size and language, blocks that never reveal, sideways overflow, console errors, the print layout and the README preview.

## Ground rules

1. **One reader, one outcome.** A story serves one audience and leaves them with one decision, one skill or one next step. Settle both in the brief and write them on top of the storyline; a chapter that serves neither goes. [references/storyline.md](references/storyline.md)
2. **Facts from dated sources.** Market figures, studies, product capabilities and release states come from a source read at build time - never from memory - and appear in the story's sources with the date they were read. Product facts change three times a year; quote the release they belong to. [references/claims-and-sources.md](references/claims-and-sources.md)
3. **Numbers say what they are.** A calculator shows its assumptions and the `illustrative` label; a sample client is labelled `fictitious`; a client's own figures appear only when the client gave them for this purpose. Never a precise-looking number without its basis.
4. **Client content stays private.** A story with a client's name, brand, figures or a live bid lives in a private repository without Pages, and its export and PDF travel through the channels agreed for the bid. Public hosting only for neutral material.
5. **Settle rights in the brief.** Logos, typefaces, photos and quotes need a right to use them; a client's logo or a reference customer's name needs their permission; licensed fonts go into a repository only after the user's yes. [references/brand-assets.md](references/brand-assets.md)
6. **Mark what AI made.** Images, voices and videos generated with AI carry a visible note - readers and the EU AI Act's transparency rules expect it. Real people are never generated.
7. **Every block prints.** A bid portal, a steering committee or a printer sees the PDF, not the page: every interactive block needs a final state for print. [references/interactions.md](references/interactions.md#print)
8. **Look before handing over.** Run the checks and look at the screenshots yourself - each chapter on a laptop and a phone, both languages, the print layout. [references/checks.md](references/checks.md)

## Workflow

1. **Brief.** Format (training, point of view, bid page, pre-read), reader and outcome, occasion and reading time, languages, brand and rights, what material exists (deck, whitepaper, notes, the client's figures, the tender's questions), what the reader should try, delivery (link, file, PDF, page limits of a bid portal), repository and deadline. Ask in one message with a default for each; read what the user provides instead of asking for what is written down. [references/brief.md](references/brief.md)
2. **Storyline.** Chapter titles with one sentence each, the building block per chapter, and the hero's promise - shown to the user before any code. A wrong storyline costs a full rewrite; a wrong colour costs a minute. [references/storyline.md](references/storyline.md)
3. **Research.** One pass for every claim and number the storyline needs: sources with URL and the date read, the assumptions behind each calculation, the client's figures from the brief. [references/claims-and-sources.md](references/claims-and-sources.md)
4. **Start from the template.** `gh repo create <owner>/<name> --private --template svierk/salesforce-story-starter --clone`, then `npm install`. Keep the sample that matches the format as a pattern and remove the other. [references/build.md](references/build.md#start)
5. **Brand.** Names in `src/brand/brand.ts`, tokens and font in `src/brand/theme.css` - including the print colours - and the logo in `src/brand/Logo.tsx`. [references/brand-assets.md](references/brand-assets.md)
6. **Write.** All text into the story's `content.ts`, English first unless the brief says otherwise, then arrange the kit's blocks in `Story.tsx`. Show the user the first two chapters on screen early. [references/build.md](references/build.md#write-a-story), [references/interactions.md](references/interactions.md)
7. **Check.** Adapt the e2e specs to the story (chapters, the calculator's numbers, the quiz) and run `npm run test:e2e`; then `story-check.mjs shots` and `print`, and look at the images. Fix causes, re-run. [references/checks.md](references/checks.md)
8. **Deliver.** README with the preview image, the export and the PDFs, the sources and assumptions, who may receive the files; commit and push in the user's name. Offer a video walkthrough. [references/delivery.md](references/delivery.md)

## Saving effort

- **Change storyline, content and brand - not the shell.** Read only the starter files you change; the story page, the kit, print and export are tested.
- **Text in `content.ts`, layout in `Story.tsx`.** A content change never touches a component; a translation is a second pass over one file.
- **Reuse a block before writing one.** The kit covers calculators, comparisons, self-checks, maps, steps, checklists, cards, numbers and quizzes; a new block also needs a print state, a mobile layout and a test.
- **Use `story-check.mjs`, not ad-hoc screenshot code.** It loads every chapter fresh at each window size and language and reports what is off in one run.
- **Show early.** The storyline before the code, two chapters on screen before the rest - a direction change is cheap then.

## The check script at a glance

```bash
S=<skill-dir>/scripts/story-check.mjs
npm run dev -- --port 5173 &                     # the story must be running - or check the export file
node $S shots   --url http://localhost:5173 --stories <id> --sizes 1440x900,390x844 --langs en,de --out shots
node $S print   --url file://$PWD/export/<name>.html --stories <id> --langs en,de --out shots
node $S preview --url http://localhost:5173 --views "<id>@.story-hero,<id>/<chapter>@.calc,<id>/<chapter>@.steps" \
  --captions "Hero,Business case,Roadmap" --title "<Client> · <Story>" --logo src/brand/logo.svg --out docs/preview.jpg
npm run export && npm run pdf                    # export/<name>.html and export/<id>.pdf
```

Options and what each finding means are in [references/checks.md](references/checks.md).

## Alongside the other skills

This skill does its whole job on its own. When other skills from the same marketplace are installed too, the work splits like this:

- **Demo Designer** - records a walkthrough of the story: chapter by chapter along the deep links, with captions and subtitles, for readers who prefer to watch, or as a teaser for the link ([references/delivery.md](references/delivery.md#video)).
- **Prototype Pilot** - when the story should show the app itself: a clickable prototype on Salesforce-shaped data. A point of view can link to the prototype or embed its preview image.
- **DevOps Builder** - when a training module or point of view about pipelines turns into setting one up for real.
- **DevOps Operator** - commits and pull requests once the story lives in a team repository with a workflow.

## Reference map

- [references/brief.md](references/brief.md) - questions for the brief, defaults, what to read instead of asking, formats and their typical length
- [references/storyline.md](references/storyline.md) - chapter patterns for training, point of view, bid page and pre-read, the hero, lenses and tags, writing for readers who skim
- [references/claims-and-sources.md](references/claims-and-sources.md) - which claims need a source, dating sources, calculators and their assumptions, fictitious and client data, AI-generated media
- [references/build.md](references/build.md) - the starter's structure, starting from the template, writing a story, languages, deep links, adapting the tests
- [references/interactions.md](references/interactions.md) - when each building block pays off, how to fill it, print states, writing a new block
- [references/brand-assets.md](references/brand-assets.md) - neutral, own or client brand, logos, typefaces, photos, rights, the print theme
- [references/checks.md](references/checks.md) - `story-check.mjs` commands and options, findings and their fixes, pitfalls the scripts cannot see, the visual review
- [references/delivery.md](references/delivery.md) - repository and README, export and PDF, bid portals, who may receive what, video walkthrough, hand-over
- [references/sources.md](references/sources.md) - where to read current facts
