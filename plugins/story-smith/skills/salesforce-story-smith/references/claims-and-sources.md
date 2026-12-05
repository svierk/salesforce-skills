# Claims and sources

A point of view is only as strong as its weakest number. Readers forward stories; a wrong figure travels with them.

## What needs a source

| Claim                                                  | Source                                                                                       |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| A market figure, a survey result, a benchmark          | The study itself, not an article quoting it - with its year and sample                       |
| What a product can do, its limits, its editions        | The vendor's current documentation or release notes - name the release                       |
| A method or framework (DORA metrics, a maturity model) | Its original publication or maintained site                                                  |
| A regulation and its dates                             | The official text or the regulator's page                                                    |
| A reference customer's result                          | A published case study, or the customer's written permission                                 |
| The client's own figures                               | The brief - quote them as the client's ("your four releases a year"), never as a market fact |

Statements of opinion - the recommendation, the roadmap - need no source; they need to be recognisable as the author's view.

## Dating sources

Every source in a story's `sources` list has a label, a URL and the date it was read (`accessed: 'YYYY-MM-DD'`); the story shows it, the PDF prints the URL in full. Read the source at build time - a figure from memory, or from a model's training data, is not a source. When a page cannot be fetched automatically, ask the user for the document instead of working around the block.

Product facts change with every release: quote the release a capability belongs to, and say "generally available" or "beta" when it matters.

## Calculators and their assumptions

- **Inputs** start at the client's figures from the brief, or at plausible values for a fictitious client - never at values chosen to make the result look big.
- **Levers** are the things the recommendation changes, each with an effect stated in the assumptions: "checks on every pull request avoid 40 % of hotfixes".
- **Effects** come from a source or from the team's experience - and say which. Experience is a fine basis when it is named as such.
- **The `illustrative` label** stays on every calculation that is not a quote. The assumptions text sits under the result, in the same box, and in the PDF.
- **Round honestly.** Show what the inputs support: thousands for a yearly cost, whole percent for a share.
- **Test the arithmetic.** A Playwright test sets inputs and levers and expects the exact result - in both languages and number formats.

## Fictitious and client data

- A sample client is fictitious throughout: name, people, figures. Label it with `Disclaimer fictitious` and say so in the hero's meta and the footer.
- A real client's figures appear only in a private repository, only when the client gave them for this purpose, and only as the client's.
- No real person's name, photo or quote without their consent; roles instead of names ("the release manager").

## AI-generated media

Images, voices and videos made with generative AI carry a visible note in the story and the PDF ("Illustration generated with AI"). The EU AI Act's transparency rules (Article 50) expect synthetic content to be recognisable, and readers trust a story more when they know what is real. Never generate a real person's face or voice; never present a generated image as a product photo or a screenshot.
