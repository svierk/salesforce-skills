# Storyline

The storyline is the story in a dozen lines: the hero's promise, the chapter titles with one sentence each, and the building block per chapter. Write it, show it to the user, and build only once they agree.

## The hero

The first screen answers three questions: what is this, what do I get, how long does it take.

- **Eyebrow** - format and subject: "Point of view · Larkspur Mobility", "Training · Salesforce DevOps".
- **Title in two parts** - the change, from where to where: "From release weekends / to releases on demand". The second part carries the gradient.
- **Lead** - two sentences: the reader's situation and what the story offers.
- **Meta** - reading time, audience, and a label for anything fictitious or illustrative.
- **Chapter links** - the storyline at a glance; the reader can jump.

## Chapter patterns

### Point of view

| Chapter       | Question it answers                  | Typical block                                           |
| ------------- | ------------------------------------ | ------------------------------------------------------- |
| Situation     | Where are you today, in your words?  | `Stats` with the client's figures, `FilterMap` of pains |
| Insight       | What do others know that helps?      | `Cards` with dated sources                              |
| Self-check    | Where do you stand?                  | `Assessment` ending in a maturity band                  |
| Business case | What is it worth?                    | `Calculator` with levers, labelled illustrative         |
| Roadmap       | How do we get there, in which order? | `Steps`, one phase each                                 |
| Next steps    | What happens on Monday?              | `Cards` with owner and date                             |

### Training module

Every chapter answers **Understand** (the idea, why it matters) and **Apply** (what you do with it). The starter's `Part` tags show which lens a part serves; a chapter without an _Apply_ part is a lecture.

| Chapter        | Typical block                                          |
| -------------- | ------------------------------------------------------ |
| Why it matters | `Compare` - before and after, with what stays the same |
| How it works   | `Steps` - the process; `FilterMap` - practices by area |
| How you know   | `Cards` or `Stats` - the measures                      |
| Try it         | `Checklist` - something to do this week                |
| Quiz           | 3-5 questions with the reason behind each answer       |

### Bid page

One chapter per evaluation criterion, in the order of the tender, with the tender's own words in the chapter title. Each chapter: the answer in one sentence, the evidence (a reference, a figure, a method), and a block that makes it tangible - a roadmap, a team map, a comparison of options. The PDF is the deliverable the evaluators score; check its page count against the portal's limit early.

### Workshop pre-read

Three or four short chapters: the goal of the workshop, the picture everyone should share, and a self-check or a map whose result participants bring along. End with the agenda and what to prepare.

## Lenses and tags

Tags above each part tell the skimming reader what it is for. The starter ships two kinds: the training lens (_Understand_, _Apply_) and the point-of-view lens (_Situation_, _Insight_, _Recommendation_), plus value tags (_Quality_, _Speed_, _Economy_, _Risk_). Add a tag in `src/kit/tags.ts` when a story needs another lens - keep it to a handful, or tags become decoration.

## Length

About 10 minutes reads to the end: 4-6 chapters, 2-3 parts each, one building block per part at most. A 20-minute training takes 6-8 chapters with a checklist halfway, so readers can stop and come back - deep links bring them to the chapter. A chapter intro is two sentences; a card is a title and one or two sentences. When a point of view needs more than six chapters, it is two stories.

## Writing for readers who skim

- **Chapter titles say the point,** not the topic: "Releases cost a weekend each" instead of "Current state".
- **One idea per paragraph,** the claim first, the detail after.
- **Numbers with their unit and basis:** "€29,640 a year, at four releases and 60 hours each".
- **The reader's words,** not the vendor's: the client's terms from the brief, the tender's terms in a bid.
- **Same structure in both languages.** Translate meaning, not words, and check that German texts still fit their boxes - they run about a third longer.
