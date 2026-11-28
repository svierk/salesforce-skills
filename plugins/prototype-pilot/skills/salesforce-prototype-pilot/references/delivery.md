# Delivery

A prototype is finished when someone else can open the repository, understand what it shows, run it and know which assets they may use.

## Repository

- **Private** for anything in a customer's brand. Settings like the user's other demo repositories (see [build.md](build.md#start)).
- Commits and pull requests in the **user's name**; follow their attribution rules (some users want no co-author trailer).
- **Large images:** pushes of several megabytes over HTTPS can fail with `HTTP 400` / "RPC failed". Raise the buffer for that repository - `git config http.postBuffer 157286400` - and push again.
- Keep `node_modules`, `dist` and build info out of Git; keep licensed fonts out until the user said yes.

## README

In this order:

1. Title and one paragraph: what the prototype is, for whom, that it runs without an org and shows the Salesforce records behind each screen.
2. A demo-only note: fictitious people and data, estimated values marked, photo and font credits.
3. **The preview image** - `proto-check.mjs preview` with 4-5 key screens and short captions, saved as `docs/preview.jpg` (around 2400 px wide, under 1 MB).
4. What the demo shows - a table by area.
5. Devices (one preview per device when there are several), presenter features and deep links.
6. Run: `npm install`, `npm run dev`, `npm run build`, `npm run export`.
7. **Share with colleagues** - the table below, with the rights note for the export.
8. The demo video, when there is one: a poster image linking to the MP4.
9. Structure, briefly.
10. **Brand assets** - asset, source, rights or licence note.
11. **Path to a real implementation** - per area, what replaces the mock data ([salesforce-mapping.md](salesforce-mapping.md#the-readmes-path-to-a-real-implementation)).

Regenerate the preview after visible changes; an outdated preview is the first thing people notice.

## Share it

Colleagues want to present the prototype too, often without Node, Git or access to the repository.

| Colleagues who …   | Give them                                                                                                                                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| present it         | `npm run export` → `export/<name>.html`: one file with scripts, styles, images and fonts embedded. A double click opens it offline in a desktop browser - device switch, data panel and presenter tab included. |
| change it          | Access to the repository, then `npm install && npm run dev`.                                                                                                                                                    |
| show it on a phone | `npm run dev` in the same Wi-Fi, or a private host. Phones open local HTML files without scripts, so the export does not run there.                                                                             |
| watch it           | The demo video.                                                                                                                                                                                                 |

- **Check the export** like the app: `proto-check.mjs flow --url file:///…/export/<name>.html --steps checks/flow.json`. A missing image means a path that bypasses `asset()`.
- **Size:** placeholders make a few hundred kilobytes, a dozen press photos and a font about 4 MB - fine for chat and mail. Resize photos to the size they are shown before exporting.
- **Rights travel with the file.** It contains the brand's typeface and photos: say in the README and the hand-over who may receive it (the customer's and the project's people only, internal channels) - never a public host for a prototype in a customer's brand.
- The `export/` folder stays out of Git; the file is built, not versioned.

## Demo video

A prototype records well: every screen is a deep link, `?device=` picks the device, the data is scripted and the panel tells the architecture story beside the device. When the Demo Designer is installed, it records the video; this skill prepares what it needs:

- **The main click path** in `checks/flow.json`, green on every device - the storyboard follows it.
- **A fresh load per scene.** The prototype does not write in-app navigation back to the hash, so a second `goto` to the same `#view` keeps the previous scene's state. Add a changing query string (`?take=<time>#home`) when opening a scene.
- **Stage 1600 × 900 at scale 1.2** gives 1080p with device and panel large enough to read; captions at the **top**, because the phone's tab bar sits at the bottom. Hide the caption before clicking the device switch, which sits under it (Demo Designer 0.7 or later).
- **Texts appear twice** - in the device and as JSON in the panel. Scope waits and clicks to `.device` (`page.locator('.device').getByText(…)`), or Playwright's strict mode stops the take.
- **Inner scrolling.** Screens scroll inside `.viewport`, so an element below the tab bar counts as visible but sits under it - the Demo Designer's `click` (0.6 or later) scrolls it free by itself.
- **Captions and cards name what the panel names** - only licensed clouds, and what is used rather than what is missing. A video that promises an industry cloud the customer does not have is a new version, not a correction.
- **Brand on the cards:** the customer's typeface in the card template, the logo as SVG, the accent colour from the theme tokens, and the photo credit on the outro.
- Keep the storyboard in the prototype's repository (`demo/`) and each video version in `docs/demo/<version>/` with its subtitles, `timeline.json`, a poster image and a talk track timed to the scenes; frames stay in a temporary workspace. The starter's `demo/storyboard.mjs` is the template.

## Hand-over message

Short, in the user's language: the repository link, how to start it (`npm run dev`, phone in the same network) and how to share it (`npm run export`), the deep links and devices worth knowing for the presentation, what is real (photos, figures, sources) and what is demo content, open decisions (rights, assets still missing), and what was checked (`shots`, `flow`, devices, window sizes).

## Follow-ups worth offering

- A demo video or README GIF of the prototype - the Demo Designer records it along the deep links ([demo video](#demo-video)).
- Tablet or web layouts when the brief started with the phone only ([devices.md](devices.md)).
- The same prototype in another language or for another brand - brand, data and replies change, the shell stays.
- Turning it into a real app on an org - the Multi-Framework Wizard takes the screens to a React UI bundle on Salesforce data.
