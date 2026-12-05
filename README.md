# 🧠 Salesforce Skills

Agent skills for Salesforce teams. Each skill packages the know-how for one kind of work - the questions to ask, the steps to take, the tools to use and the mistakes to avoid - so an AI coding agent can do that work the way an experienced practitioner would.

Skills are plain Markdown in the open [Agent Skills](https://agentskills.io) format (`SKILL.md`). This repository publishes them as a plugin marketplace, one plugin per skill, so a team installs only what it needs.

## 🧩 Skills

### DevOps

Built around the [Salesforce DevOps Starter Kit](https://github.com/svierk/salesforce-devops-starter-kit) - GitHub-native CI/CD from small, composable GitHub Actions, with a strategy guide that maps teams to one of five blueprints.

| Plugin                                        | For                         | Does                                                                                                                                       | Status  |
| --------------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| [🏗️ devops-builder](plugins/devops-builder)   | Pipeline owners, tech leads | Choose a blueprint, set up the pipeline and GitHub around it, audit and upgrade it                                                         | Preview |
| [🧭 devops-operator](plugins/devops-operator) | Everyone who ships changes  | Guided branches, retrieves, commits, pull requests, checks and promotions in plain language - on GitHub, GitLab, Azure DevOps or Bitbucket | Preview |

### Testing

Built around the [Salesforce UTAM E2E Testing](https://github.com/svierk/salesforce-utam-e2e-testing) template - end-to-end UI tests for Lightning Experience with [UTAM](https://developer.salesforce.com/docs/platform/utam) page objects, WebdriverIO and the page objects Salesforce publishes for every release.

| Plugin                                    | For                                  | Does                                                                                                 | Status  |
| ----------------------------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------- | ------- |
| [🧪 e2e-automator](plugins/e2e-automator) | Developers, testers, test automation | Turn stories into UTAM UI tests, write page objects for custom components, fix and upgrade the suite | Preview |

### Development

Built around the [Awesome LWC Collection](https://github.com/svierk/awesome-lwc-collection) - ready-to-use Lightning Web Components with Jest tests, accessibility checks and documentation, and the project setup around them.

| Plugin                                | For                   | Does                                                                                                                 | Status  |
| ------------------------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------- | ------- |
| [⚡ lwc-crafter](plugins/lwc-crafter) | Salesforce developers | Build, fix and review Lightning Web Components - reuse first, secure, tested and accessible - and set up the tooling | Preview |

### Architecture

Built around [Polyglot Arcade](https://github.com/svierk/polyglot-arcade) - Salesforce Multi-Framework end to end: an Angular hub, a React cabinet and an LWC OSS game that share one org's data and meet on Lightning pages as microfrontends, along four integration patterns and documented decisions - plus a headless surface whose Hall of Fame Claude renders as HXL widgets.

| Plugin                                                      | For                                | Does                                                                                                                                                                                | Status  |
| ----------------------------------------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| [🧙 multi-framework-wizard](plugins/multi-framework-wizard) | Architects, tech leads, developers | Design, build, embed, review and fix apps with React, Angular, LWC and external microfrontends on one org's data - with Agentforce where it helps                                   | Preview |
| [🦸 hxl-hero](plugins/hxl-hero)                             | Developers, architects             | Build, ship, try and fix HXL widgets that Claude, ChatGPT, Slackbot and an Agentforce agent render from the org's data - Apex tools, Lightning types, MCP server, sign-in and setup | Preview |

### Showcase

Built around the [Salesforce Prototype Starter](https://github.com/svierk/salesforce-prototype-starter) - clickable web and mobile apps on Salesforce-shaped data, shown on a phone, a tablet or in a browser window, in the customer's brand, with the records behind each screen in view and a click path that is checked on every device. The Prototype Pilot builds customer prototypes from it; the Demo Designer records them - and orgs, apps and sites - as videos on Playwright, Google Chrome and ffmpeg, finished like a hand-edited screencast.

Built around the [Salesforce Story Starter](https://github.com/svierk/salesforce-story-starter) too - interactive explainers, points of view and training modules as one page per story, with calculators, self-checks and quizzes to try out, shared as an offline file and an A4 PDF. The Story Smith writes them for enablement, clients and bids.

| Plugin                                        | For                                               | Does                                                                                                                                                                          | Status  |
| --------------------------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| [🎬 demo-designer](plugins/demo-designer)     | Consultants, presales, developers, product owners | Storyboard, record and render demo videos with cursor, captions, cards and subtitles - for bids and pitches, sprint reviews, teasers and training                             | Preview |
| [🛩️ prototype-pilot](plugins/prototype-pilot) | Consultants, presales, architects                 | Build clickable web and mobile app prototypes on Salesforce-shaped data in the customer's brand - with the records behind each screen, presenter features and scripted checks | Preview |
| [📖 story-smith](plugins/story-smith)         | Consultants, presales, enablement leads           | Build interactive points of view, training modules and bid pages - with calculators, self-checks and quizzes, dated sources, scripted checks, an offline file and a PDF       | Planned |

## 🚀 Install

In Claude Code:

```text
/plugin marketplace add svierk/salesforce-skills
/plugin install devops-builder@salesforce-skills
/plugin install devops-operator@salesforce-skills
/plugin install e2e-automator@salesforce-skills
/plugin install lwc-crafter@salesforce-skills
/plugin install multi-framework-wizard@salesforce-skills
/plugin install hxl-hero@salesforce-skills
/plugin install demo-designer@salesforce-skills
/plugin install prototype-pilot@salesforce-skills
```

In editors without the `/plugin` command, the CLI does the same: `claude plugin marketplace add svierk/salesforce-skills`, then `claude plugin install <plugin>@salesforce-skills`.

To give a whole team the skills, add the marketplace and the plugins to the **project's** settings file in your Salesforce repository - everyone who opens the repository is offered them:

```json
{
  "extraKnownMarketplaces": {
    "salesforce-skills": {
      "source": { "source": "github", "repo": "svierk/salesforce-skills" }
    }
  },
  "enabledPlugins": {
    "devops-builder@salesforce-skills": true,
    "devops-operator@salesforce-skills": true,
    "e2e-automator@salesforce-skills": true,
    "lwc-crafter@salesforce-skills": true,
    "multi-framework-wizard@salesforce-skills": true,
    "hxl-hero@salesforce-skills": true,
    "demo-designer@salesforce-skills": true,
    "prototype-pilot@salesforce-skills": true
  }
}
```

Other agents that read `SKILL.md` can use the skill folders under `plugins/*/skills/` directly.

Each plugin is versioned and [released](https://github.com/svierk/salesforce-skills/releases) on its own, tagged `<plugin>--v<version>`. `/plugin marketplace update salesforce-skills` picks up new releases.

## 📄 Project configuration

The DevOps skills share one small file in your Salesforce repository, `.github/salesforce-devops.yml`. It records how the team works - blueprint, environment branches, where new work starts, branch naming, work items, commit style, how changes are promoted - so no skill has to guess, and a new joiner has the short answer to "how do we work here?". The DevOps Builder writes it during setup; you can also write it by hand:

```yaml
# yaml-language-server: $schema=https://raw.githubusercontent.com/svierk/salesforce-skills/main/schemas/salesforce-devops.schema.json
version: 1
blueprint: B1
environments: [main]
base: main
branches:
  feature: feature/{item}-{slug}
items:
  tracker: github
  pattern: '\d+'
commits:
  style: conventional
  item: footer
promotion:
  tool: none
```

The [JSON Schema](schemas/salesforce-devops.schema.json) gives editors validation and autocompletion through the first line; [schemas/examples](schemas/examples) has a file for every blueprint.

## 🤝 Alongside Salesforce's official skills

Salesforce publishes its own skills and plugins in [`forcedotcom/sf-skills`](https://github.com/forcedotcom/sf-skills). They are the foundation: broad and close to the platform. The skills here do not replace them. They add what comes from real projects - one reference repository per skill, the seams between tools, guardrails and reviews - and both sets can stay installed together.

| Area                                    | Salesforce's skills                                              | The skills here add                                                                                       |
| --------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Apex, Flow, metadata, SOQL, deployments | `salesforce-development`                                         | Nothing - use theirs                                                                                      |
| Code quality                            | `salesforce-code-quality`                                        | The Code Analyzer as a gate in the pipeline (DevOps Builder)                                              |
| Agents                                  | `agentforce-adlc`                                                | Deploying agents and running their tests in the pipeline (DevOps Builder)                                 |
| Pipelines and promotions                | `dx-devops` for DevOps Center                                    | Pipelines on GitHub Actions (DevOps Builder) and the daily Git work on any Git platform (DevOps Operator) |
| Lightning web components                | `experience-lwc`                                                 | Reuse from a catalog, one reference setup, a guard on every write, reviews (LWC Crafter)                  |
| UI bundles                              | `experience-react`, generators for React and Angular bundles     | Choosing surfaces, embedding, external guests, reviews of the whole (Multi-Framework Wizard)              |
| Widgets and MCP                         | `platform-lightning-widgets`, single widgets and Lightning types | The chain around a widget in every client: turning HXL on, sign-in, activation, access, checks (HXL Hero) |
| End-to-end UI tests                     | -                                                                | UTAM tests from story to release (E2E Automator)                                                          |
| Demo videos                             | -                                                                | Scripted recordings (Demo Designer)                                                                       |
| Points of view, trainings, bid pages    | -                                                                | Interactive stories with dated sources, an offline file and a PDF (Story Smith)                           |

Good to know when you use both:

- **Installing theirs:** `/plugin install salesforce-development@claude-plugins-official`; the other plugins come with `/plugin marketplace add forcedotcom/sf-skills`. Some skills, such as `dx-devops-promote` or the App MCP skills, come only with `npx skills add forcedotcom/sf-skills`.
- **A refused `sf` command is not an error.** `salesforce-development` lets some raw commands, such as `sf data query` or `sf project retrieve`, through only once the skill that owns them has run in the session. The skills here run the skill the refusal names and carry on.
- **Plugin recommendations** are a question for you: `salesforce-development` proposes Salesforce plugins that match a request and can stop the first write until you answer. If you chose the skills here for an area, `/salesforce-development:plugin-recommendations off` ends that; add `--project` for one project only.
- **Guardrails add up.** Salesforce's deploy gate protects production, the DevOps Operator protects branches, and the LWC Crafter checks every component file - also those Salesforce's skills wrote. Leave their opt-in `SFDX_AUTO_DEPLOY` off, so a file reaches the org only after those checks.
- **Where two skills fit one request,** say in the project's `CLAUDE.md` which goes first, for example:

  ```markdown
  For Lightning web components, use the LWC Crafter first for reuse, conventions and review, and Salesforce's `experience-lwc` skills for design-to-code, migrations and validators.
  ```

## 🧱 Principles

- **Facts come from the source.** Skills read versions, inputs and configuration from the tools and repositories they work with at run time, instead of carrying copies that go stale.
- **Show before changing.** Anything that affects the team - repository settings, secrets, protected branches, orgs - is shown as exact commands and run only after confirmation.
- **CLI first.** Skills work through the official command line tools - `sf`, `gh`, `git` - so every step is transparent and reproducible by hand.
- **Plain language for the people doing the work.** Skills explain what they do in the terms of their audience, not in the terms of the tool.

## 🤝 Contributing

Ideas, bug reports and new skills are welcome - see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Released under the [MIT License](LICENSE).
