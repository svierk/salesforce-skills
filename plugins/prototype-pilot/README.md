# 🛩️ Prototype Pilot

Build clickable web and mobile app prototypes on Salesforce-shaped data - for pitches, bids and customer workshops - without an org and without starting from scratch.

For consultants, presales and architects who need to show a customer-facing app before anything is built: an owner or member app, a service portal or website, a field companion. The prototype runs in any browser and full screen on a phone or tablet, switches between phone, tablet and a web app in a browser window, looks like the customer's brand with official photography, typeface and logo, and shows on the desktop - beside the device - which Salesforce records, objects and queries sit behind each screen.

![Salesforce Prototype Starter: invitation, home, asset, guides and advisor chat](https://raw.githubusercontent.com/svierk/salesforce-prototype-starter/main/docs/preview.jpg)

## What it does

| Job                      | Example requests                                                                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **New prototype**        | "Build a clickable demo app for our members: their product and its data, a help centre and a chat with their personal advisor - for a pitch next week" |
| **From a concept**       | "Here is the concept PDF - turn it into a clickable mobile prototype and show which Salesforce objects each screen reads"                              |
| **Rebrand or translate** | "Make the same prototype for Acme in their brand and in French"                                                                                        |
| **Devices**              | "Show the same app on a tablet too, with a switch in the demo" · "The customer wants a self-service portal - make it a web app"                        |
| **Extend or fix**        | "Add an appointment booking to the prototype" · "The header overlaps the phone on my laptop"                                                           |
| **Share and hand over**  | "Add a preview image to the README and push it to a private repository like our other demos" · "My colleagues need to present it without Node"         |

- **Starts from a template** - the [Salesforce Prototype Starter](https://github.com/svierk/salesforce-prototype-starter) brings the whole shell: phone, tablet and browser frames with their own layouts behind a device switch, navigation, deep links, the data panel, presenter shortcuts, scripted chat replies, a Case lifecycle, PWA, full screen on real devices and a single-file export. The work is brand, data and screens.
- **Phone, tablet, web** - the brief settles which devices the customer needs; tablet and web get layouts of their own (sidebar or top navigation, list and detail side by side, dialogs instead of sheets), not a stretched phone.
- **Shareable** - `npm run export` writes one HTML file with everything embedded, which colleagues open offline with a double click; the README says who may receive it.
- **Authentic brand, early** - official press photography, the customer's typeface and the exact logo are settled in the brief, with their rights; labelled placeholders until they arrive, never a drawing of the product.
- **An honest architecture story** - each screen maps to the objects and APIs the real solution would use, from the clouds the customer licenses: the core by default (Service Cloud, Knowledge, Enhanced Messaging, Experience Cloud identity, `Asset` and `Product2`), an industry cloud's objects only once its licence is confirmed.
- **Checked, not hoped** - a script looks through Chrome at every deep link, device and three window sizes, finds overlaps, overflow and broken images, runs the main click path on every device and composes the README preview.

## The check script

`scripts/proto-check.mjs` needs only Node.js and Google Chrome:

```bash
node proto-check.mjs shots   --url http://localhost:5173 --views invite,home,asset/specs,advisor/chat --devices phone,tablet,web --out shots
node proto-check.mjs flow    --url http://localhost:5173 --steps checks/flow.json --devices phone,tablet,web
node proto-check.mjs preview --url http://localhost:5173 --views invite,home,asset,guides,advisor/chat \
  --captions "Invitation,Home,Asset,Guides,Advisor" --title "Acme · Owner App" --out docs/preview.jpg
```

## Guardrails

- Rights are settled in the brief: press photos are usually for editorial use, corporate typefaces are licensed, and a client's assets go into a repository outside the client's organisation only after you say yes.
- Product facts come from press kits and reference works, estimates are marked on screen, and demo content is labelled as such.
- People and records are fictitious; prototypes in a customer's brand live in private repositories.
- Sites that block automated access are not worked around - press kits and media centres are used instead.

## Alongside other skills

- [🎬 Demo Designer](../demo-designer) records a video or GIF of the prototype along its deep links and the click path this skill checked - with the data panel beside the device and the customer's brand on the cards.
- [🧙 Multi-Framework Wizard](../multi-framework-wizard) turns the prototype into a real React UI bundle on an org's data.
- [⚡ LWC Crafter](../lwc-crafter) builds a screen as a Lightning web component for Lightning Experience or Experience Cloud.
- [🦸 HXL Hero](../hxl-hero) brings the experience into Claude, ChatGPT or Slackbot as widgets.
- [📖 Story Smith](../story-smith) writes the point of view, training or bid page around the prototype - with a business case, a roadmap and the prototype's preview.
- [🧭 DevOps Operator](../devops-operator) handles commits and pull requests once the prototype lives in a team repository.

## Requirements

- Node.js and npm
- Google Chrome - for the checks and the preview image (`CHROME_PATH` for another location)
- [GitHub CLI](https://cli.github.com) (`gh`) - to create the prototype from the template repository

## Install

```text
/plugin marketplace add svierk/salesforce-skills
/plugin install prototype-pilot@salesforce-skills
```

In editors without the `/plugin` command, use the CLI: `claude plugin marketplace add svierk/salesforce-skills`, then `claude plugin install prototype-pilot@salesforce-skills`.
