# Devices

One prototype, up to three form factors: a **phone**, a **tablet** and a **web** app in a browser window. The starter shows them behind a switch in the desktop header, so a pitch can show how the same solution looks on each device - with the same data, the same panel and the same deep links.

## Choosing devices in the brief

| The customer builds …                                    | `devices` in `brand.ts`         | Opens with |
| -------------------------------------------------------- | ------------------------------- | ---------- |
| A mobile app (owner, member, patient app)                | `['phone']`                     | Phone      |
| A mobile app that also runs on tablets (showroom, field) | `['phone', 'tablet']`           | Phone      |
| A website, customer portal or self-service site          | `['web']` or `['web', 'phone']` | Web        |
| One solution across channels, or still undecided         | `['phone', 'tablet', 'web']`    | Phone      |

The first entry opens by default and the switch disappears with a single device. Ask in the brief; when the user names only "an app", default to phone and offer tablet and web as a follow-up - each device adds layouts to check.

## What the starter does per device

| Device | Frame                                               | Navigation                              | Layout                                                                                               |
| ------ | --------------------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Phone  | iPhone 393 × 852 with status bar and Dynamic Island | Tab bar                                 | One column, accordions, bottom sheets, back buttons                                                  |
| Tablet | iPad Pro 11" landscape, 1194 × 834                  | Sidebar with brand, contact and profile | Two columns; list and detail side by side; all spec groups open; centred dialogs                     |
| Web    | Browser window 1280 × 820 with address bar          | Top navigation with contact and profile | As the tablet, centred at 1180 px; the address bar shows a path per view; passkey instead of Face ID |

- `?device=tablet` and `?device=web` open a device directly - for deep links, `proto-check.mjs --devices` and demo videos.
- A real phone (≤ 600 px) always gets the phone layout full screen; a real tablet or touch screen gets the app full screen without frame, header or panel.
- The desktop stage fits device and panel into the window with a computed CSS `zoom` (`useStageZoom` in `App.tsx`) - a 1280 px browser frame and a 420 px panel fit a 1280 × 720 projector.

## Building screens for tablet and web

The tablet and web layouts share the class `wide` on the device frame; a screen reads `useStore().device`.

- **Rethink, do not stretch.** A phone screen at tablet width looks empty. Use the room: two columns on Home (hero and journey beside each other), photo beside the configuration, every spec group open in two columns, four gallery columns.
- **List and detail.** Guides, messages, requests and records become a list on the left and the open item on the right (`.split`, `.split-list`, `.split-detail`). Open the first item by default, mark the active row, drop the back button in the detail.
- **The chat stays open** beside the contact's profile; opening the contact's tab counts as reading the message.
- **Bottom sheets become dialogs** (`.wide .sheet`), toasts move to the top right.
- **Remount by tab, not by view** on list-and-detail screens (`screenKey` in `App.tsx`), so the list keeps its scroll position while the detail changes.
- **Web is a site, not a big app.** Name the steps as a site would (sign in, passkey), show a path in the address bar, centre the content - and keep the onboarding full width.
- **CSS per device:** shared rules under `.wide`, frame rules under `.device.tablet` or `.device.web`. Grid columns as `minmax(0, 1fr)`, as always.

## Checking every device

```bash
node proto-check.mjs shots --url http://localhost:5173 --views <every deep link> --devices phone,tablet,web --out shots
node proto-check.mjs flow  --url http://localhost:5173 --steps checks/flow.json --devices phone,tablet,web
```

`shots` writes one folder per device. Steps whose label differs between devices take alternatives - `{ "click": ["Turn on Face ID", "Create a passkey"] }` clicks the first that is visible. Look at the tablet and web crops as carefully as the phone: empty halves, a stretched hero, a list without a selected row and a dialog at the bottom edge are the usual misses.

For the README, one preview per device: `preview --device tablet --views home,guides --width 2900` and `--device web --width 3000` (crops are rounded to the frame).
