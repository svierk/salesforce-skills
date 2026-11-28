# Clickable prototypes

A demo of a solution that is not built yet: a clickable web or mobile app on Salesforce-shaped mock data, made from the [Salesforce Prototype Starter](https://github.com/svierk/salesforce-prototype-starter) - often by the Prototype Pilot. It records better than any org: no login, no loading spinners, scripted replies that always say the same, every screen a deep link, and a data panel beside the device that tells the architecture story in the same frame.

The starter is the reference for both skills of the Showcase category. Its [demo/storyboard.mjs](https://github.com/svierk/salesforce-prototype-starter/blob/main/demo/storyboard.mjs) records a complete pitch walkthrough with this library - start from it for any prototype built on the starter, and try the recorder against its [live demo](https://svierk.github.io/salesforce-prototype-starter/) when no prototype is at hand.

## What a prototype gives the storyboard

| Prototype                                                 | Use in the video                                                                     |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Deep links (`#home`, `#asset/specs`, `#advisor/chat`)     | Each scene opens its own screen; one scene is re-recorded alone                      |
| `?device=phone\|tablet\|web` and the switch in the header | A chapter that shows the same app on a phone, a tablet and in a browser window       |
| The data panel beside the device                          | Focus frames on the record behind the screen - the architecture story without slides |
| Scripted replies and timed Case statuses                  | A chat answer and a status change that look the same in every take                   |
| `checks/flow.json`, the click path its builder checked    | The storyboard's click path - labels and order are proven on every device            |
| The prototype's theme tokens and typeface                 | Cards, captions and focus colour in the same brand                                   |

No org, so no `salesforceLogin`, no persona checks and no side effects in an org - a retake costs only time. The prototype's own data is fictitious; a prototype in a customer's brand still stays private ([ground rule 8](../SKILL.md#ground-rules)).

## Stage and framing

- **16:9 at 1600 × 900, scale 1.2** - 1080p, with the phone and the panel large enough to read. The starter fits device and panel into the window itself; a tablet or a browser window and the panel fit too.
- **Captions at the top** (`theme: { captionPosition: 'top' }`): the phone's tab bar sits at the bottom, the header above the device holds only the brand. The device switch sits under the caption band, where `click` refuses to press while a caption shows - hide it (`caption(null)`) before the switch, and glide the cursor away after the click before the next caption.
- **Theme from the prototype:** caption background, accent, ripple and focus colour from its tokens; the customer's typeface in `cards.html` through an `@font-face` next to the card file; the logo as an SVG with `xmlns` - without it the image stays empty.
- **Keep the prototype as it is.** It already looks like the customer's app; the brand lives around it in cards and captions.

## Recipes

```js
/** A fresh load per scene - the prototype does not write in-app navigation back to the hash. */
async function open(hash, device) {
  const query = new URLSearchParams({ take: String(Date.now()), ...(device ? { device } : {}) });
  await app.page.goto(`${URL}?${query}#${hash}`);
  await ready(app, app.page.locator('.device'), { settle: 900 });
  await app.page.mouse.move(app.mouse.x, app.mouse.y);
}

// texts appear twice - in the device and as JSON in the panel - so scope to the device
const inDevice = (text) => app.page.locator('.device').getByText(text);
const tab = (name) => app.page.locator('.tabbar').getByRole('button', { name, exact: true });
// a panel block by its exact title - field names in the JSON would match a loose filter
const panel = (label) =>
  app.page.locator('.insp-block').filter({ has: app.page.locator('.insp-head strong').getByText(label, { exact: true }) });
```

- **Same hash, no reload.** Navigating inside the app leaves the URL's hash as it was, so a second `goto('#home')` changes nothing and the next scene starts in the previous one's state. The changing query string forces the load.
- **Strict mode.** `getByText('…is with me')` finds the chat bubble and the same text in the panel's JSON; Playwright stops the take. Scope waits and clicks to `.device`.
- **Inner scrolling.** Screens scroll inside `.viewport`; an element below the tab bar counts as visible but is covered. `click` hit-tests its point and scrolls the element free on its own - no `scrollToElement` before it. Use `scrollToElement` only where the scroll itself is the beat.
- **One focus per moment, device then panel.** Frame the card in the device, hold, then frame its block in the panel - one frame around both spans the empty gap between them.
- **Device chapter.** `getByRole('tab', { name: /Tablet/ })` in the header switches; the tablet's sidebar is `.sidebar`, the browser's top navigation `.webnav`. Badges join a button's name (`Advisor 1`), so match with `/^Advisor/`.
- **Only the clouds the customer has.** Captions, cards and the outro name the objects and products the panel shows - and the panel names only what the customer licenses. "Asset and Product2" is a fine story; an industry cloud the project does not have costs a re-cut. Name what is used, not what is missing - a caption that says "no industry cloud" points at a gap.
- **Probe the path first** - or run the prototype's `checks/flow.json` with the Prototype Pilot's `proto-check.mjs flow`: a green flow means every label the storyboard clicks exists.

## Structure that worked

A pitch walkthrough of about 1:45: intro card with the app's three jobs as chips - one chapter per job with a step badge (`2/5`), each ending on the record in the panel - a device chapter (phone → tablet → web) - outro with the target architecture as the call to action and the photo credit. Scenes of 8-30 s, captions of about 4 s (`readable(scene, { min: 3.5 })`).

## The cast

Two people act in most prototypes: the customer who uses the app and the personal contact who answers. Keep them in the cast list like any other demo ([the cast](storyboard.md#the-cast)) - names, roles and pronouns from the prototype's mock data, the same in captions, cards and the talk track. The customer is the "logged-in user" here: the app greets them by name, so the narration speaks of them by that name. A lower third at the contact's first scene works when the prototype has a portrait; with initials only, the contact's profile screen introduces them.

## Versions and talk track

- **A folder per version** - `out/v2/`, `out/v3/` - and the same in the prototype's repository (`docs/demo/v2/`), never over the last one. A version that showed something wrong (a product the customer does not license) leaves the tree but stays in the history; say so in the README's version table.
- **Talk track from the timeline.** `render` returns `timeline`; write it next to the video (`timeline.json`) and take the talk track's time marks from it - one section per chapter with a stage direction and the words, the key message and what the speaker must know up front (mock data, scripted replies, estimated values), the cast with pronouns.

## Where the files go

The storyboard, the branded card file and the logo into the prototype's repository (`demo/`), the accepted MP4 with its `.srt`, `timeline.json`, a poster still and the talk track into `docs/demo/<version>/`, linked from the README. Frames, takes and `node_modules` stay in a temporary workspace; `demo-kit.mjs` and `cards.html` are copied in from this skill rather than versioned in the prototype.
