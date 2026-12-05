# 📖 Story Smith

Build interactive explainers, points of view, training modules and bid pages - one web page per story, with chapters to read and try out - without starting from scratch.

For consultants, presales, architects and enablement leads who need people to read to the end: a point of view for a client's decision-makers, a training module for a team, a bid page for evaluators, a pre-read before a workshop. Each story has a hero that says what the reader gets, chapters with a calculator on the reader's numbers, a before-and-after slider, a self-check or a quiz, and dated sources at the end. It goes out as a link, as one HTML file that opens offline, and as an A4 PDF for a bid portal or a printer.

![Salesforce Story Starter: a point of view with a business-case calculator and a five-step roadmap](https://raw.githubusercontent.com/svierk/salesforce-story-starter/main/docs/preview.jpg)

## What it does

| Job                      | Example requests                                                                                                                       |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Point of view**        | "Write a point of view for Acme on moving from change sets to a pipeline - with a business case on their numbers and a roadmap"        |
| **Training module**      | "Turn our DevOps onboarding deck into a 10-minute training with a quiz at the end" · "A training on Agentforce testing for our admins" |
| **Bid page**             | "Answer these five evaluation criteria from the tender as an interactive page, and give me a PDF under 12 pages for the portal"        |
| **Workshop pre-read**    | "A pre-read for Thursday's discovery workshop - with a self-check the participants bring along"                                        |
| **Rebrand or translate** | "Make the same point of view in our company's brand and in German" · "Another client, same story"                                      |
| **Extend, fix, share**   | "Add a self-check to chapter 3" · "The PDF cuts off the calculator" · "My colleagues need it without Node"                             |

- **Starts from a template** - the [Salesforce Story Starter](https://github.com/svierk/salesforce-story-starter) brings the whole shell: story page and chapter navigation, the interactive kit, English and German, deep links, a print layout in which every block shows its final state, the single-file export, a PDF script and Playwright tests. The work is storyline, content and brand.
- **Storyline first** - one reader, one outcome; chapter patterns for points of view, trainings, bid pages and pre-reads, agreed with you before any code.
- **Honest numbers** - facts from sources read at build time and dated in the story; calculators with their assumptions in view and the illustrative label; sample clients labelled fictitious; AI-generated media marked.
- **Every block prints** - the PDF shows final values, every step open, the quiz with its answers and every source URL in full.
- **Checked, not hoped** - a script reads the story through Chrome: every chapter's deep link at laptop and phone size in each language, blocks that never reveal, sideways overflow, console errors, the print layout, and the README preview.

## The check script

`scripts/story-check.mjs` needs only Node.js and Google Chrome:

```bash
node story-check.mjs shots   --url http://localhost:5173 --stories acme-pov --sizes 1440x900,390x844 --langs en,de --out shots
node story-check.mjs print   --url file://$PWD/export/acme-story.html --stories acme-pov --langs en,de --out shots
node story-check.mjs preview --url http://localhost:5173 --views "acme-pov@.story-hero,acme-pov/case@.calc,acme-pov/roadmap@.steps" \
  --captions "Point of view,Business case,Roadmap" --title "Acme · From release weekends to releases on demand" --out docs/preview.jpg
```

## Guardrails

- Facts come from sources read at build time and carry the date they were read; client figures only from the client, quoted as theirs.
- Calculations show their assumptions and stay labelled illustrative; sample clients are fictitious and say so.
- A story with a client's name, brand, figures or a live bid stays in a private repository without Pages; its files travel through the channels agreed for the bid.
- Logos, typefaces, photos and quotes need a right to use them, settled in the brief; AI-generated media is marked, and real people are never generated.

## Alongside other skills

- [🎬 Demo Designer](../demo-designer) records a walkthrough of the story along its chapter deep links, with captions and subtitles - for readers who prefer to watch.
- [🛩️ Prototype Pilot](../prototype-pilot) builds a clickable prototype of the app a point of view recommends; the story can link to it or show its preview.
- [🏗️ DevOps Builder](../devops-builder) sets up the pipeline a DevOps point of view or training talks about.
- [🧭 DevOps Operator](../devops-operator) handles commits and pull requests once the story lives in a team repository.

## Requirements

- Node.js and npm
- Google Chrome - for the checks, the print image and the preview (`CHROME_PATH` for another location)
- [GitHub CLI](https://cli.github.com) (`gh`) - to create the story from the template repository

## Install

```text
/plugin marketplace add svierk/salesforce-skills
/plugin install story-smith@salesforce-skills
```

In editors without the `/plugin` command, use the CLI: `claude plugin marketplace add svierk/salesforce-skills`, then `claude plugin install story-smith@salesforce-skills`.
