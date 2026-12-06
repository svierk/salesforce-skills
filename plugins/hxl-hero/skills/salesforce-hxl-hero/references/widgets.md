# Widgets

A widget is a `UiWidgetBundle` in `uiWidgets/<name>/` with three files. It knows nothing about the tool or the envelope - its attributes arrive through the renderer of the envelope type ([lightning-types.md](lightning-types.md#the-renderer)). Salesforce's `platform-widget-generate` skill and its references are precise on components, formulas and styling; read them for anything this page does not cover.

| File                       | Holds                                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------------- |
| `<name>.json`              | `{ "type": "lightning__agentforceWidget", "contentBody": { "widgetBody": { ... } } }`, root `tile/widget` |
| `schema.json`              | The attribute contract: `properties.attributes` (`lightning__objectType`) with one property per attribute |
| `<name>.uiwidget-meta.xml` | `masterLabel`, `description`, `widgetType` `JSON`                                                         |

## The palette

Read it from the org, not from memory:

```bash
sf api request rest '/services/data/v<api>/actions/standard/discoverUiComponents' --method POST \
  --body '{"inputs":[{"pageType":"FRAGMENT"}]}' -o <alias>
sf api request rest '/services/data/v<api>/actions/standard/getUiComponentSchemas' --method POST \
  --body '{"inputs":[{"pageType":"FRAGMENT","componentDefinitions":["tile/row","tile/text","tile/button"]}]}' -o <alias>
```

The schemas name every property, its enum and its default. Leave out an attribute whose value equals the default. At Winter '27 the palette was `tile/*`: layout (`column`, `row`, `container`, `separator`, `spacer`), content (`text`, `markdown`, `code`, `image`, `icon`, `avatar`, `badge`, `progress`, `callout`, `link`, `spinner`), collections (`list`, `listitem`, `table`, `accordion`, `accordionitem`) and `button`.

Not every component is ready for a release. The HXL Playground's component catalog marks each one **GA**, **Beta**, **Developer Preview** (early access, its API can change - use it in a sandbox only) or **Coming soon** (in the playground only, not in an org). Build with what the component reference of the HXL guide lists and the org's `discoverUiComponents` returns. A component that appears only in an example or in the playground - `tile/card` in the guide's hotel card, at Winter '27 - is a preview until the reference lists it.

## Prototyping in the playground

The [HXL Playground](https://www.headlessexperiencelayer.com) renders a widget's composition with mock data, next to an editor, in the renderers of Agentforce, Slackbot and ChatGPT among others, in light and dark. Use it to sketch a widget with the user before the Apex exists, and to see a channel you cannot sign in to. Copy the JSON into `<name>.json` and write `schema.json` for the attributes.

- **Widgets** (`#widget/local`) starts from a template or from scratch; widgets live in the browser's local storage only. **Share** copies a link that carries the whole definition - the way to hand a sketch to someone else or keep it.
- **Components** (`#components`) shows each component's properties, variants and status; **Tutorials** (`#01-hello-world`) cover bindings, loops, conditions and formulas.
- A preview is not the channel: Salesforce notes that it can differ from the live experience. A widget is verified in the real client ([testing.md](testing.md)).

## Composition

```json
{
  "definition": "tile/row",
  "meta": { "forEach": "{!$attrs.entries}", "forItem": "$entry" },
  "attributes": { "justify": "between" },
  "children": [
    { "definition": "tile/text", "attributes": { "text": "{!$entry.player}", "weight": "semibold" } },
    { "definition": "tile/text", "attributes": { "text": "{!FORMATNUMBER($entry.score)}", "variant": "h3" } }
  ]
}
```

- **Root:** `tile/widget`, then one `tile/column` that holds everything.
- **Bindings:** `{!$attrs.<attribute>}` for the widget's attributes, `{!$<item>.<field>}` inside a `forEach`. Every `$attrs` name must exist in `schema.json`.
- **`meta.forEach` / `forItem`** repeat a component per list item - without `forItem` the item is `$Item`, and `forIndex` names a variable for its position. **`meta.if`** includes it when a boolean is true. `if` needs a real boolean - an attribute like `hasEntries` or a comparison - never a string or a number, which fails the evaluation; a missing or null value counts as false.
- **`if` and `forEach` on one component** filter per item when the condition names the item (`{!$entry.isActive}`), and show or hide the whole list when it names a widget attribute.
- **Formulas** inside `{! }`: `IF`, `AND`, `NOT`, `ISBLANK`, `TEXT`, `&` for text, `FORMATNUMBER`, `CASE` and more - only the functions the documentation or Salesforce's `widget-formulas` reference lists. Both branches of an `IF` have the same type; numbers become text with `TEXT()`.
- **A formula that cannot be evaluated fails the whole tool call,** not only the widget, and after Apex has committed. `FORMATNUMBER(x) & ' points'` and `TEXT()` of an empty value both did, the second even in an `IF` branch that was not taken. Build a line that joins a value that may be empty in Apex, and try every state: a formula behind `meta.if` only runs when the condition is true.
- **Numbers in a table:** the column types of `tile/table` format numbers, currencies, percentages and dates in the renderer, with no formula (`lightning__numberColumnType`, `lightning__dateColumnType` in the guide's HXL Lightning types reference). Their locale per channel was not verified - compare the channels, as with `FORMATNUMBER` ([verified.md](verified.md#lightning-types-and-widgets)). A cell holds a number or a text of up to 255 characters.
- **Lists in `schema.json`:** `"lightning:type": "lightning__listType"` with `"items": { "lightning:type": "@apexClassType/c__<Class>$<Inner>" }` - the item's fields are not repeated.

## Actions

A `tile/button` without an action renders disabled. Two actions exist:

```json
{ "definition": "tile/button", "attributes": {
    "label": "My player card", "variant": "secondary", "iconName": "user",
    "actions": { "click": [ { "definition": "action/sendMessage", "attributes": { "content": "Show my Polyglot Arcade player card." } } ] } } }
```

- **`action/openLink`** opens `url` - for the app where the user acts. Take the URL from the tool's result (configuration in the org), never type it into the widget.
- **`action/sendMessage`** posts `content` as a new message of the user, and the client answers it - usually with another tool. Phrase it as the user would ask, with the product's name, so the model picks the right tool. Before a risky action the agent may ask the user to confirm first.

## Images

A `tile/image` loads its `src` in the client, not in the org:

- **Without sign-in.** The image must be reachable without authentication - a Salesforce file or a link into the org does not render. Use a public CDN or a public site.
- **A Trusted URL for its host.** Add the image host as a Trusted URL in the org; for MCP clients Salesforce then provisions the Content Security Policy of the MCP server itself (HXL guide, `hxl-widget-composition`, "Use Static Resources in Widgets").
- **PNG, JPEG, GIF or WebP.** SVG and other types do not render. A `data:` URI needs `;base64`, a payload whose first bytes match its type, at most 8 MiB decoded, and no `{! }` inside.
- **`alt` is required** - at most 125 characters, `""` for a decorative image. `size` (`auto`, `sm`, `md`, `lg`, `full`) fixes the width; the height follows the aspect ratio.

Take image URLs from the tool's result, like links. The checker reports a missing `alt`, an SVG and a `data:` URI without `;base64` (`widget-image`).

## Style

- Semantic variants, not colours or pixels: `variant`, `size`, `color` from the component's enum.
- At most one `primary` button per group. A `tile/button` without `variant` **is** primary - give every other button `secondary`, or `destructive` for one that deletes or cancels. The checker reports two primary buttons side by side (`widget-primary-buttons`).
- Icons (`iconName`) come from a fixed list, the type `lightning__iconName` - semantic names such as `user`, `trash` or `open-in-new` that every channel maps to its own icon. Read the list from the guide's HXL Lightning types reference or the component's schema in the org; a name outside it is not an icon there, even when an icon library has it.
- Heading levels mean something different in every client, and a widget has no sizes per channel. `h1` looks right in Claude and takes over the narrow Agentforce panel. For a widget in both channels, Polyglot Arcade uses `h3` for the title, `h4` for sections and `h5` or `h6` for numbers. Look at it in every channel it serves.
- Empty and error states as a `tile/callout` with the result's message, behind `meta.if`.
- A button that stands alone stretches in a column - wrap it in a `tile/row` to keep its width.
- The client renders in its own theme, light or dark; do not assume a background.

## Checking a widget

- Every `$attrs` binding resolves to a schema property, every schema property is bound in the renderer - the checker of this skill reports both.
- Render it without the client with `mcp-try.mjs render` ([testing.md](testing.md#rendering-a-widget)) - in both themes, with real data and with the empty state.
