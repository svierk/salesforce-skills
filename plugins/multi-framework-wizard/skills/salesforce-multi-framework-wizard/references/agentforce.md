# Agentforce

Where an agent or an AI client plugs into a multi-framework architecture. Polyglot Arcade answers its roadmap question "who is this week's champion?" with a headless surface - HXL widgets in Claude through a custom MCP server since v1.1.0 ([A headless surface](#a-headless-surface)), and in Lightning through the Agentforce agent Arcade Host since v1.2.0 ([Agent output as UI](#agent-output-as-ui)). For the other touchpoints this reference applies the arcade's rules and points to where their current state lives. Every one of them moves between releases: read the status, framework support and org requirements in the sources before designing with it ([sources.md](sources.md#salesforce-documentation)).

## Agent or UI

| Give it to an agent                                                      | Keep it in the UI                                                    |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| Questions across data - "who leads this week?", "which accounts played?" | Real-time and high-frequency interaction - a game loop, a live board |
| Guided tasks with a few steps and rules                                  | Spatial work - drag and drop, canvas, maps                           |
| Summaries, explanations, next steps                                      | Work where every click must be fast and exact                        |

An agent is one more surface: it gets a role, a pattern and a data path like every other one.

## A conversation inside a UI bundle

The **Agentforce Conversation Client** brings an employee agent's chat into an app outside Lightning. At Winter '27 Salesforce documents it for React UI bundles:

```tsx
import { useEffect, useRef } from 'react';
import { embedAgentforceClient } from '@salesforce/agentforce-conversation-client';

export function AgentPanel({ agentId }: { agentId: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    embedAgentforceClient({ container, agentforceClientConfig: { agentId, renderingConfig: { mode: 'floating' } } });
    return () => container.replaceChildren();
  }, [agentId]);
  return <div ref={ref} />;
}
```

- **Check the API first.** The guide's text also names `createAccWidget`; read the installed package's exports and the Conversation Client Developer Guide before writing the call.
- **Angular:** Salesforce's feature package `@salesforce/ui-bundle-template-feature-angular-agentforce-conversation-client` brings the client as the `<app-agentforce-conversation-client>` component; read the current version from npm. By hand, an Angular component with an element reference that mounts in `ngAfterViewInit` and clears the container in `ngOnDestroy` follows the same shape. Salesforce's guide documented React only at Winter '27, so either way verify it in a scratch org and record it in an ADR.
- **One place.** Put the conversation where users start - the entry point - not into every bundle. Inline mode needs a container with a real height.
- **Org requirements at Winter '27**, all org-wide (ground rule 10): Agentforce turned on, at least one Agentforce Employee Agent with topics and actions, the first-party Salesforce cookie requirement turned off in My Domain, and the app's origin under Trusted Domains for Inline Frames with the Lightning Out type in Session Settings. A `frontdoorUrl` is only for apps without an org session - never for a guest you do not control.
- **Customer-facing agents** on a site use Enhanced Chat instead; the guide links the alternatives.
- Salesforce's `experience-ui-bundle-agentforce-client-generate` skill generates the integration for React and Angular; this skill decides where it goes and what it may touch.

## An agent on the same data

The agent answers from and acts on the same records the apps write - "who is this week's champion?" is a query on `Arcade_Score__c`, not a new API.

- **No second data path.** Agent actions - a flow, an Apex action, a prompt template - read and write the same objects under the agent user's permissions. If an action needs Apex, it follows the same rules as any Apex endpoint ([data-and-security.md](data-and-security.md#the-data-model-as-contract)).
- **The data contract is the agent's contract.** Object and field labels and descriptions are what the agent reasons over - write them so a planner picks the right action, and keep the vocabulary the same as in the apps.
- **A dedicated permission set** for what the agent may read and do, smaller than a user's. An agent that changes data is validated like a host-saves guest: known fields, checked types, attributed to what the context says.
- **The agent is optional.** An org without Agentforce still runs the apps, so keep the agent out of the main deploy and let the setup skip it with a message. The Arcade Host's source sits in `agent/`, and the org needs the feature when it is created.
- **Hand over the agent itself.** Agent Script, topics, actions and test cases belong to an agent skill - Salesforce's `agentforce-adlc` plugin. Publishing the agent and running its tests in a pipeline belong to the DevOps Builder. Agents are `AiAgentDefinition` metadata from API 68.0; retrieve them with their dependencies before reviewing.

## Agent output as UI

Structured agent output can render as interactive UI instead of text. At Winter '27 that is **Lightning types** - a `LightningTypeBundle` with a `schema.json` bound to the action's output and a `renderer.json` - and **UI widgets** from the Headless Experience Layer (beta), which render the same output for an Agentforce agent in Lightning and, through MCP, in Claude, ChatGPT and Slackbot.

- **Reuse the domain's vocabulary.** The widget for a result shows the same fields, names and colors as the surfaces - a leaderboard row looks like a leaderboard row.
- **The widget is a surface too:** one role, its data through the action, no hidden calls of its own.
- **One card, two channels.** The Arcade Host shows the same widget file as Claude. Agentforce ties a type to one output that holds the whole card and MCP tools return their fields one by one, so the agent gets thin wrapper actions and the tools stay untouched ([ADR 0004](https://svierk.github.io/polyglot-arcade/decisions/0004-arcade-host-agent)). Clients draw heading levels differently, so check the widget in every channel.
- Salesforce's `platform-lightning-widgets` skills generate Lightning types and widgets; the HXL Hero builds the whole chain around them, for both channels.

## A headless surface

The apps' data in the AI clients people already use, without a UI to build: Polyglot Arcade's Hall of Fame and player card render in Claude as HXL widgets, served by its custom MCP server `polyglotArcade` on the same `Arcade_Score__c` records ([ADR 0003](https://svierk.github.io/polyglot-arcade/decisions/0003-headless-surface)). What it means for the architecture:

- **A surface, not a fifth integration pattern.** It frames nothing and saves nothing; it reads the score sheet and answers questions. Give it one role, a place in the overview diagram and the navigation back to the entry point - a widget button that opens the app.
- **The same data path, one documented exception.** MCP tools are Apex invocable actions, which the UI API cannot provide - the named reason for Apex ([data-and-security.md](data-and-security.md#the-data-model-as-contract)). The classes run `with sharing` and query in user mode, as the user who signed in to the client.
- **Read-only by default.** Results are still written on the other surfaces; a tool that writes is validated like a guest.
- **Org-wide changes to show first:** turning on the HXL beta, registering each client as an agent for its sign-in, activating the MCP server, the permission set that grants the tool classes.

With the HXL Hero installed, hand the build, the setup and the fixes to it. Without it, these are the facts the arcade verified that the documentation leaves out:

- Deploy `Settings:UiWidget` (`hxlEnabled`) on its own before the deploy with widgets - in the same deploy it comes too late. Scratch orgs: `settings.uiWidgetSettings.hxlEnabled` in the definition.
- An MCP server is active through a Tooling API record `McpServerAccess`; its URL contains the org's My Domain - copy it from Setup, **MCP Servers**.
- Since December 2026, orgs reject a new External Client App with the MCP scope. Register each client as an agent in the org's Headless Toolkit app ([setup guide](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html)). Keep an app the org already has: it works until December 8, 2027 and cannot be created again. Never put one into the main deploy - it would fail in every new org.
- A user without access to the tool's Apex class sees no tools.
- A widget renders one result: tool descriptions ask for exactly one request per call.

## Data for other AI clients

Salesforce Hosted MCP Servers expose org capabilities - since Winter '27 also agents as MCP tools - to clients like Claude. The same rules hold: the tool works on the shared data under a named user's permissions, with a task-specific name and description, and the org-wide setup is shown before it is changed. Salesforce's standard servers answer in text; a custom server with HXL widgets - the headless surface above - shows the answer as UI.

## Building with Agentforce Vibes

Agentforce Vibes and Builder Central generate UI bundles from natural language. The output is an ordinary Salesforce DX project with UIBundle metadata, so the architecture still applies: one role per surface, the data as contract, the trust settings, the X-ray before merging.
