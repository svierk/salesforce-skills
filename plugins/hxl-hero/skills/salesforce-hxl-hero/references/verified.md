# Verified in an org

What Polyglot Arcade v1.1.0 to v1.3.0, and where it says so Salesforce's Pronto sample or the HXL Collection spike, verified in scratch orgs on Winter '27 (API 68.0, with metadata at 67.0 and 68.0), October and November 2026, and what the official documentation of that release did not say. Every line is a fixed point, not the current truth - check it again when a step fails on a later release, and update the project's docs with what you find.

## Turning HXL on

- The setting is `Settings:UiWidget` - `UiWidgetSettings` with the field `hxlEnabled`. In a scratch org definition: `"settings": { "uiWidgetSettings": { "hxlEnabled": true } }`.
- Before the setting is on, the org does not list the metadata type `UiWidgetBundle` at all. `LightningTypeBundle`, `McpServerDefinition` and `ExternalClientApplication` are listed regardless.
- A deploy that contains the setting **and** widgets fails with `Not available for deploy for this organization` on every `UiWidgetBundle` file: the org checks the widgets before it applies the setting. Deploy `Settings:UiWidget` on its own first.

## Lightning types and widgets

- Widgets and Lightning types deploy together in one deploy; the Metadata API orders the widget before the type that references it. Deploying them separately: widgets first.
- Lists in an Apex response are bindable as a top-level output (`List<Inner>` on a `@InvocableVariable`); the response type types them `@apexClassType/c__<Class>$<Inner>` and the renderer binds them with two segments, `{!$attrs.outputValues.<list>}`. Global inner classes with `@AuraEnabled` fields work.
- `FORMATNUMBER(<number>)` printed `3310`, without a thousands separator, in the MCP renderer.
- A widget renders in the client's theme (light or dark) from the host context.
- A formula that cannot be evaluated fails the whole tool call, after Apex has committed: a tool that writes has saved its change while the client shows an error. `FORMATNUMBER(x) & ' points'` did this; `TEXT(x) & ' points'` works.
- `TEXT()` of an empty value fails the same way, even in an `IF` branch that is not taken. A player card failed for everyone whose only round in a game was lost.
- A formula behind `meta.if` only runs when the condition is true, so a failing formula stays hidden until that state occurs.
- A `meta.forEach` inside a `meta.forEach` works in the MCP renderer and in the panel (a list of cells in a list of columns).

## The MCP server

- `McpServerDefinition` has no active flag. Setup's **Activate** creates a Tooling API record `McpServerAccess` (`DeveloperName`, `MasterLabel`, `Active`, `McpServerId`); a script can create it or set `Active = true`.
- The server definition can be written from scratch and deployed - no need to create it in Setup first. The tool's API definition for an Apex action: `apiSource` `API_CATALOG`, `apiIdentifier` `aa:apex-<Class>`, `operation` `<Class>`.
- Server URLs contain the org's My Domain since November 2026: `https://api.salesforce.com/platform/mcp/v1/d/<my-domain>/scratch/custom/<server>` is what Setup showed for a scratch org on 2026-11-18. A Salesforce maintainer called the URLs "fully dynamic" and said the old ones "may go away in the future" ([pronto pull request 22](https://github.com/trailheadapps/pronto/pull/22)). The forms for production, sandboxes and Developer Editions come from the [mcp-hosted wiki](https://github.com/forcedotcom/mcp-hosted/wiki/Connecting-Your-MCP-Client), which recommends the `/d/` form for all orgs but left open whether custom servers follow it in every org type; not tried there.
- The older URLs, which Polyglot Arcade's connect step prints at v1.3.0: `.../v1/custom/<server>` for production and developer orgs, `.../v1/sandbox/custom/<server>` for sandboxes **and scratch orgs** (they report `Organization.IsSandbox = true`).
- The protected-resource metadata at `https://api.salesforce.com/.well-known/oauth-protected-resource/platform/mcp/v1/<rest of the server URL>` names the authorization server: the org's My Domain for the `/d/` form, `login.salesforce.com` or `test.salesforce.com` for the older one. It answers for any name, so it proves neither the org nor the server. For `/d/<my-domain>/trailblaze/` (Trailhead Playgrounds) it returned 404 on 2026-12-14.
- The tool's input schema wraps the action's input: `{ "inputs": [ { ... } ] }`. Unwrapped arguments fail with `JSON_PARSER_ERROR`.
- A call with several entries in `inputs` returns all results, but the widget renders none: the MCP App shows "Couldn't render a rich UI for this response, please check out the text response returned." Claude did bundle periods on its first try; a tool description that asks for exactly one request per call fixed it.
- A changed tool description reached `tools/list` of the hosted server after about two minutes.
- A user without access to the tool's Apex class gets an empty `tools/list`, and a call fails with `You don't have access to the Apex class`. `classAccesses` in the users' permission set fixes it.
- The `ui://` resource is an MCP App of about one megabyte - Salesforce's widget renderer - with a CSP for the org's domain. The tool result carries `structuredContent` and `_meta["salesforce/uiMetadata"]` with the resolved widget tree.

## Agentforce in Lightning

- The same widget JSON renders in the panel and in Claude, including `action/sendMessage`, `action/openLink`, `meta.if` and `forEach`. A `renderer.json` at the root of the type is enough; `lightningDesktopGenAi` is not needed.
- A scratch org definition with `Einstein1AIPlatform`, `einsteinGptSettings.enableEinsteinGptPlatform` and `agentPlatformSettings.enableAgentPlatform` gives the licences _Agentforce (Default)_ (3), _Agent platform builder_ and _Einstein Prompt Templates_. No Data Cloud.
- `sf agent publish authoring-bundle` and `sf agent activate` work without turning Agentforce on in Setup. The Agent Script output needs no `genAiFunction` and no `source`.
- An `@InvocableVariable` of a global inner class of another class works as the output: `global ArcadeHallOfFame.Response hallOfFame`, with the response's own fields annotated `@InvocableVariable`.
- `sf agent activate --json` without `--version` picks the latest version that is **not active**, although its help says "latest". When the latest is already active, it activates the one before, without an error. `BotVersion` (`VersionNumber`, `Status`, filtered by `BotDefinition.DeveloperName`) tells which is active.
- `sf agent preview --authoring-bundle` crashed for an employee agent at CLI 2.155.7: it reads `defaultAgentUser`, which such an agent does not have. `--api-name` on the published agent works.
- `sf agent publish` writes into the project it runs in: `aiAgents/`, `aiAgentDefinitionVersions/` and the action classes, without a trailing newline and with a changed XML header. Pronto, whose classes live in subfolders, got flat copies next to them. Deploying the source folder again then failed with `Can't edit an active bot version` on `AiAgentDefinitionVersion`.
- Without the permission set with `agentAccesses`, a user sees no Agentforce icon and no error.
- With it, a user needs neither the licence `EinsteinGPTCopilotPsl` nor `CopilotSalesforceUser`. Both widgets rendered for a Standard Platform User in Polyglot Arcade, and Pronto's widget for a Standard User and an admin.
- A scratch org without the Agentforce settings has no `EinsteinGPTCopilotPsl`, no sObject `BotDefinition` and no metadata type `AiAuthoringBundle`. With them it has all three.
- A link to the org's `my.salesforce.com` domain in an action's output became the text `URL_Redacted`, also inside a widget's `action/openLink`, so the button opened `/lightning/n/URL_Redacted`. A path works.
- The replacement depends on the org's **Trusted URLs** (`CspTrustedSite`), per host (HXL Collection spike, December 2026): with an active Trusted URL for `https://<org>.my.salesforce.com` - context `All`, every CSP directive off - the full link reached the panel; the `lightning.force.com` link of the same record stayed `URL_Redacted` until it had an entry of its own. Polyglot Arcade's `.salesforce.app` link stayed intact because that org has a Trusted URL for `https://*.salesforce.app`. MCP clients get every link unchanged.
- Apex cannot tell the channels apart to pick a link: `System.Request.getCurrent().getQuiddity()` is `INVOCABLE_ACTION` for a call from the MCP server and for one from an agent.
- A follow-up question that a widget's `action/sendMessage` posts is an ordinary turn, and the model can answer it in text without a card. In the HXL Collection spike a list agent without a flag did so in the panel once, and in 1 of 9 preview turns; the flag of [when the card has to appear](agentforce-channel.md#when-the-card-has-to-appear) gave 27 of 27 turns with one action and one card, over four actions and button follow-ups.
- The model can claim an action without calling it: "The disc was dropped in column 4", with no call in the trace and the game unchanged.
- A card appears only when the model calls the platform tool `__show_tool_results__` after the action. Its inputs are `caption` and `tool_ids`, and the caption becomes the text above the card. A deterministic `run @actions` executes the action and shows no card.
- An instruction to call an action "for every message" looped until the agent answered "I have reached my processing limit". `available when` on a variable that `before_reasoning` resets each turn stopped it.
- `with message = @system_variables.user_input` compiles and binds the user's sentence to an action input.
- An action can have more outputs next to the one with the Lightning type (Pronto: `isSuccess`, `message`, `reviews`).
- A Standard User and a Standard Platform User each get the panel and their own results. The agent runs as the signed-in user.
- `h1` and `h2` render far larger in the panel than in Claude, and `FORMATNUMBER` prints thousands separators in the user's locale there (`4.200`, `5,100`), unlike the MCP renderer.
- `sf org list limits` shows no limit for agent requests; `DailyDataCloudFlexCredits` is at its maximum in a scratch org. Not load-tested: about 20 requests went through.

## Sign-in

- **December 2026: no new app with the MCP scope.** On 2026-12-16 a new scratch org (API 68.0) rejected the metadata that had deployed until early December: `You can't add the MCP OAuth scope to this external client app`. Everything else of Polyglot Arcade and the HXL Collection deployed. Existing apps keep working until December 8, 2027, says the setup guide; not checked in an org.
- **Registering an agent works in a scratch org** through the Headless Toolkit app, once `HeadlessToolkitManage` is assigned. Salesforce creates `AiAgent_<agent>` with PKCE, and `ExtlClntAppGlobalOauthSettings:AiAgent_<agent>_defGlblOauthSet` holds its consumer key.
- **A local agent** takes only a `localhost` redirect URL and needs no secret. With it, the sign-in through the `/v1/d/<my-domain>/scratch/` URL, `tools/list`, a tool call and a rendered widget worked - and the sign-in and `tools/list` for a Standard User with only the project's permission set, without `HeadlessToolkitManage`.
- **An agent on a provider's server** has `isConsumerSecretOptional` false: the token exchange without the secret failed with `invalid_client`. The claude.ai connector with such an agent was not tried.
- `ExternalAiAgentSetup` was `Not available for deploy for this organization` in that scratch org and unknown to two Developer Editions.
- A deploy without a scope deletes what was moved out of the package directory, in an org that tracks source; a file added to `.forceignore` stays in the org. Tried with two Apex classes.
- Until early December 2026, an External Client App with the MCP scope deployed as metadata into scratch orgs, although Setup cannot create one there: `ExternalClientApplication`, `ExtlClntAppConfigurablePolicies` (`isEnabled`, `isOauthPluginEnabled`), `ExtlClntAppOauthSettings`, `ExtlClntAppGlobalOauthSettings`, `ExtlClntAppOauthConfigurablePolicies`.
- OAuth scope names in `commaSeparatedOauthScopes`: `MCP` and `RefreshToken` (an invalid name lists all valid ones in the deploy error).
- `ExtlClntAppGlobalOauthSettings`: `callbackUrl`, `isPkceRequired`, `isNamedUserJwtEnabled` (JWT-based tokens for named users), `isConsumerSecretOptional`. `contactEmail` on the app is required.
- The consumer key is generated by the org; retrieve `ExtlClntAppGlobalOauthSettings:<name>` to read it. A later deploy without `consumerKey` in the file keeps it.
- The login page of `test.salesforce.com` starts with "Log In with Email"; scratch org usernames (`test-...@example.com`) need **Log In with Username**, then the password in a second step. New users land on "Register Your Mobile Phone" - skippable.
- `test.salesforce.com` forwards to the My Domain used last in that browser. A user with several scratch orgs lands in the wrong one and gets "check your username and password"; opening the right org first (`sf org open -o <alias>`) fixes it.
- A PKCE authorization-code flow against the org with the External Client App's consumer key, `scope=mcp_api refresh_token` and the client's callback returned a JWT access token and a refresh token.
