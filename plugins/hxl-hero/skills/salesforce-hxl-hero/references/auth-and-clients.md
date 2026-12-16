# Sign-in and clients

MCP clients sign the user in with OAuth 2.0 against an External Client App in the org. Every tool call then runs as that user - the reason the widgets show what the user may see, and nothing more.

Since December 2026 there are two cases ([Salesforce's setup guide](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html)):

| The org                                                   | Sign-in                                                                                         |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Has no app with the MCP scope yet                         | [Register the client as an agent](#register-the-client-as-an-agent); Salesforce creates the app |
| Has an External Client App with the MCP scope from before | Keeps working until December 8, 2027. Leave it alone: deleted, it cannot be created again       |

## Register the client as an agent

Done by a person in the org's **Headless Toolkit** app. It changes the org for every user: rule 7. In production, Salesforce requires usage-based billing.

1. Assign `HeadlessToolkitManage` (**Manage Headless Toolkit**) to the admin who registers: `sf org assign permset -n HeadlessToolkitManage -o <alias>`. The app appears in the App Launcher only then. Users who only sign in do not need it.
2. **Headless Toolkit → Register an agent**: a name and the user accountable for it.
3. Where it runs decides the rest:

   | Choice                        | For                           | Redirect URL                                                         | The client needs                     |
   | ----------------------------- | ----------------------------- | -------------------------------------------------------------------- | ------------------------------------ |
   | **On a provider's server**    | claude.ai and the desktop app | The client's callback, `https://claude.ai/api/mcp/auth_callback`     | Consumer key **and** consumer secret |
   | **On a user's local machine** | Claude Code, `mcp-try.mjs`    | Only a `localhost` address, such as `http://localhost:8080/callback` | Consumer key, no secret              |

4. **With Salesforce (OAuth)**. A permission set is optional and limits who can use the agent; without one, users authorize themselves. A scope is optional too and narrows what the agent may touch - offer both for anything beyond a demo.
5. Salesforce creates the app `AiAgent_<agent>`. The consumer key and secret are under **Agent Identity**, behind an identity check - the user copies the secret into the client, it never enters the conversation (rule 8). The key alone is also readable with `mcp-connect.mjs --oauth-settings AiAgent_<agent>_defGlblOauthSet`.

**Automation:** the metadata type is `ExternalAiAgentSetup`; Salesforce's skill `experience-app-mcp-delivery-generate` deploys it. Scratch orgs rejected it with `Not available for deploy for this organization` while the app's own form worked ([verified.md](verified.md#sign-in)). Try it, and fall back to the form.

## An External Client App from before

Orgs reject a new one: `You can't add the MCP OAuth scope to this external client app`. This section is for projects that ship the metadata and orgs that already have the app.

**A project that ships it** must not stop at it in a new org. Polyglot Arcade and the HXL Collection solve it this way:

- `.forceignore` keeps the five files out of the main deploy. Do **not** move them out of the package directory: a deploy without a scope then deletes the app from orgs that track source.
- The setup first looks for the app in the org and leaves it alone. If there is none, it deploys the files from a temporary project; on the error above it goes on and points to the registration. Any other error still stops it.

Five metadata files:

| Folder                        | File                                    | Holds                                                                                               |
| ----------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `externalClientApps/`         | `<eca>.eca-meta.xml`                    | `label`, `description`, `contactEmail` (required), `distributionState` `Local`, `isProtected` false |
| `extlClntAppPolicies/`        | `<eca>_plcy.ecaPlcy-meta.xml`           | `isEnabled` true, `isOauthPluginEnabled` true                                                       |
| `extlClntAppOauthSettings/`   | `<eca>_oauth.ecaOauth-meta.xml`         | `commaSeparatedOauthScopes` `MCP, RefreshToken`                                                     |
| `extlClntAppGlobalOauthSets/` | `<eca>_glbloauth.ecaGlblOauth-meta.xml` | `callbackUrl`, `isPkceRequired` true, `isNamedUserJwtEnabled` true, `isConsumerSecretOptional` true |
| `extlClntAppOauthPolicies/`   | `<eca>_oauthPlcy.ecaOauthPlcy-meta.xml` | `permittedUsersPolicyType` `AllSelfAuthorized`, `ipRelaxationPolicyType`, `refreshTokenPolicyType`  |

- **The scopes** are `MCP` (shown as `mcp_api`) and `RefreshToken`. A wrong name fails the deploy with the list of valid names.
- **PKCE and no secret** - desktop and web clients like Claude use a public client with PKCE; JWT-based tokens for named users as the Hosted MCP guide asks.
- **The callback URL** belongs to the client: Claude `https://claude.ai/api/mcp/auth_callback`; ChatGPT shows its own per connector; Slack's Manual OAuth names its own. Several clients: several URLs, comma-separated - read the field's format in the guide for the release. With registered agents, register one agent per client.
- **`contactEmail`** is required. Use a team or placeholder address, never a person's private address in a public repository.
- **The consumer key** - the OAuth client ID - is generated by the org. Retrieve `ExtlClntAppGlobalOauthSettings:<eca>_glbloauth` into a folder outside the project and read `consumerKey`; a later deploy without it in the file keeps it. It is public; do not commit it anyway - it is org-specific.
- **Stricter options** from the guide: require a permission set for pre-authorization, IP ranges, refresh token validity and rotation, single logout. Offer them for anything beyond a demo.
- A new External Client App can take up to 30 minutes before sign-in works.

## Clients

| Client   | Connect                                                                                                                                                                                                                                                                            |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude   | claude.ai or the desktop app: **Customize → Connectors → Add custom connector**, the server URL, **Use your own OAuth client** with the client ID - for an agent registered on a provider's server also the consumer secret - then **Connect**. Claude Code inherits the connector |
| ChatGPT  | A connector with the server URL and client ID; add the callback URL ChatGPT shows to the External Client App. Salesforce's guide says the Headless Toolkit app does not support ChatGPT yet and names **Set Up Salesforce** in ChatGPT instead                                     |
| Slackbot | Add the MCP server in Slack with **Manual OAuth**, the server URL and the client ID. Widgets do not render when the server returns Block Kit                                                                                                                                       |

Then sign in as a user with the permission set and ask a question the tool answers. Start a new conversation after changing a tool description.

## Sign-in pitfalls

- **The wrong org.** Happens with the older server URL without `/d/`: `test.salesforce.com` forwards to the My Domain used last in that browser. Connect with the My Domain URL ([mcp-server.md](mcp-server.md#urls)), which names the org's own login page. To stay on the older URL, open the right org first - `sf org open -o <alias>` - and connect again; or replace the host in the login URL with the org's My Domain and keep the rest.
- **"Log In with Email".** The login page starts with an email field; scratch usernames like `test-...@example.com` are not emails. Choose **Log In with Username**; the password comes in a second step.
- **A scratch admin has no password.** `sf org generate password -o <alias>` sets one; show it only to the user who asked, for their own org.
- **Registration screens** ("Register Your Mobile Phone") for new users can be skipped.
- **Shared login hosts blocked.** An org that does not allow `login.salesforce.com` or `test.salesforce.com` needs the My Domain URL.
