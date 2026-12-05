# Sources

Where to read current facts, instead of relying on this skill or memory.

| Need                                                    | Source                                                                                                  |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| The starter's current structure, kit and scripts        | https://github.com/svierk/salesforce-story-starter - its README, `src/kit/` and `src/stories/`          |
| Current versions of Vite, React, TypeScript, Playwright | `npm view vite version` and so on - the starter's `package.json` pins what it was tested with           |
| Salesforce features, editions and release states        | https://help.salesforce.com and the release notes of the current release                                |
| Salesforce product and architecture guidance            | https://architect.salesforce.com, https://developer.salesforce.com/docs                                 |
| DevOps measures (deployment frequency, lead time …)     | https://dora.dev - the DORA research program and its yearly report                                      |
| Transparency for AI-generated content                   | https://eur-lex.europa.eu - Regulation (EU) 2024/1689 (AI Act), Article 50; the EU AI Office's guidance |
| Accessibility of web content                            | https://www.w3.org/WAI/standards-guidelines/wcag/                                                       |
| Chrome DevTools protocol (screenshots, print, metrics)  | https://chromedevtools.github.io/devtools-protocol/                                                     |
| Print CSS (`@page`, `break-before`)                     | https://developer.mozilla.org/docs/Web/CSS/@page                                                        |
| Market figures and studies                              | The study itself - the publisher's page with its year and sample, not an article quoting it             |

What the check script does is in `scripts/story-check.mjs` - read it when a behaviour is unclear; the header lists every command.
