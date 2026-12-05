# 🎬 Demo Designer

Design and record polished demo videos of Salesforce orgs, Lightning apps and components, Experience Cloud sites and project documentation - without a screen recorder or a video editor.

For consultants, presales, developers and product owners who need to show what they built. The skill turns a brief into a storyboard, drives a real browser through the click path, and renders a video that looks hand-edited: a visible cursor with click ripples, captions that work without sound, branded intro, chapter and outro cards, cross-fades, subtitles and chapter marks. Because every demo is a script, the next prospect, language, aspect ratio or release is a re-run, not a re-edit.

## What it does

| Format                    | Example requests                                                                                                                                                                                    |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Teaser**                | "Make a 20-second teaser of what's new in our app for LinkedIn" · "Highlight release 1.3 of our docs site in a short video"                                                                         |
| **Pitch walkthrough**     | "Record a demo for the Acme bid covering requirements 4.1 to 4.5" · "Re-cut our quote demo for another prospect with their logo" · "Make a demo video of our clickable prototype, phone and tablet" |
| **Sprint review / story** | "Turn ABC-123 into a 60-second demo for the sprint review" · "Show the new approval flow along its acceptance criteria"                                                                             |
| **Training clip**         | "Make a training clip: how to create a quote, step by step, with subtitles"                                                                                                                         |
| **README GIF**            | "Add a GIF of the QR code component to the README"                                                                                                                                                  |
| **Docs screenshots**      | "Take new screenshots of all our components for the catalog"                                                                                                                                        |

- **Storyboard first** - scenes, captions and seconds as a table you agree on before anything is recorded, with timing rules that keep every beat readable.
- **Real click paths** - Playwright drives your installed Chrome through the org, site or clickable prototype; Lightning base components are found by their labels, through shadow DOM.
- **Prototypes before the build** - clickable apps on the [Salesforce Prototype Starter](https://github.com/svierk/salesforce-prototype-starter) record without an org: a scene per deep link, phone, tablet and web, and the records behind each screen in the same frame.
- **Studio finish** - sharp 1080p frames from Chrome's screencast at an even 30 fps, an eased cursor, caption pills with badges, focus frames that follow their element, sub-pixel camera zooms, cards in your or your customer's brand, lower thirds that introduce each persona with portrait, name and role, device frames, cross-fades, square and portrait cuts, GIFs, a narration track.
- **Motion graphics** - intros, chapter idents, concept diagrams and 3D scenes (three.js) as web pages, rendered frame by frame for exact timing.
- **Fixed in the edit** - waits cut out with the captions kept in step, short captions held until they are readable, and UI noise such as an error badge or a rehearsal label retouched frame by frame - instead of a retake that repeats side effects.
- **Measured, not guessed** - a smoothness check finds single-frame flicker and judder that stills do not show.
- **Bid-ready** - one chapter per requirement, a personalised intro per prospect, subtitles and chapter marks for the submission, and a narration script or talk track timed to every scene for whoever speaks it.
- **A story, not a click path** - one cast list keeps names, roles and pronouns the same everywhere, and short generated scenes show what happens off screen: the visit, the delivery, the report that comes out.
- **Shared orgs** - another brand in the recording browser or as the org's theme, other clients' records hidden as they render and checked before every take.
- **The prospect's logo, the persona's face** - the customer's logo in the header and the acting persona's portrait as the avatar, set while recording or retouched into existing takes, dimmed with the page under dialogs.

## The recorder

The skill ships its recorder as a small library, `scripts/demo-kit.mjs`, and the cards as a template, `assets/cards.html`. A demo is a short script:

```js
const browser = await launch();
const app = await stage(browser, { blur: ['img.branding-user-profile'] });
await salesforceLogin(app, { org: 'demo', path: '/lightning/n/Quote_Builder' });

const scenes = [
  await captureCard(cards, 'intro', { scene: 'intro', data: { title: 'Quotes in <em>one click</em>' } }),
  await captureScene(app, 'quote', async (d) => {
    await d.caption('Pick the products', { badge: 'NEW' });
    await d.click(d.page.getByRole('button', { name: 'Add products' }));
    await d.hold(1500);
  })
];
await render(scenes, 'out/quote-demo.mp4'); // plus quote-demo.srt and chapter marks
```

## Guardrails

- Demos are recorded in sandboxes, scratch orgs and developer orgs - the login stops on a production org until you confirm it is a demo org with demo data only.
- The CLI's login URL is a live session: it goes straight to the browser and never into output, files or the conversation.
- Everything on screen is checked before hand-over: real names, emails, the logged-in user's photo and org banners are hidden or blurred, and every claim in a caption is taken from a source, not from memory.
- Seeding demo data or click paths that change records happen only after you say yes; personalised bid videos stay private.

## Alongside other skills

- [⚡ LWC Crafter](../lwc-crafter) builds and fixes the component a demo shows; a bug found while recording goes back there, not into a workaround in the click path.
- [🧙 Multi-Framework Wizard](../multi-framework-wizard) builds and fixes the React and Angular UI bundles and embedded apps a demo shows.
- [🦸 HXL Hero](../hxl-hero) builds and fixes the widgets that Claude, ChatGPT or Slackbot render; the demo records them in the client.
- [🛩️ Prototype Pilot](../prototype-pilot) builds clickable prototypes on the [Salesforce Prototype Starter](https://github.com/svierk/salesforce-prototype-starter); this skill records them along the click path the pilot checked, with the data panel beside the device - the starter ships a [storyboard](https://github.com/svierk/salesforce-prototype-starter/tree/main/demo) to start from.
- [📖 Story Smith](../story-smith) builds interactive points of view, trainings and bid pages on the [Salesforce Story Starter](https://github.com/svierk/salesforce-story-starter); every chapter is a deep link and `?lang=` picks the language, so a walkthrough records chapter by chapter.
- [🧪 E2E Automator](../e2e-automator) owns automated UI tests - a demo script is not a test, and does not become one.
- [🧭 DevOps Operator](../devops-operator) deploys to the demo org and commits the storyboard script, if the team keeps it in Git.
- Salesforce's `salesforce-test-drive` plugin builds a capability end to end as a guided walkthrough; what it builds can be recorded here like any other org.

## Requirements

- Node.js and npm
- Google Chrome - recording runs in a visible Chrome window, so the machine should stay free while a take records
- [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli) (`sf`), with the demo org authorised - for demos in Salesforce
- `playwright-core` and `ffmpeg-static` - installed by the skill into the demo's own workspace, not into your project

## Install

```text
/plugin marketplace add svierk/salesforce-skills
/plugin install demo-designer@salesforce-skills
```

In editors without the `/plugin` command, use the CLI: `claude plugin marketplace add svierk/salesforce-skills`, then `claude plugin install demo-designer@salesforce-skills`.
