![Human OS. Your words, on a good day.](assets/cover.svg)

# Human OS 2.1

An open-source set of instructions for AI assistants. It helps an agent decide how much work a question needs, when to look something up, how to explain a hard idea and when a two-word reply is enough.

[**Use the core prompt**](prompts/core.md) · [Install the plugin](docs/install.md) · [Read the full handbook](prompts/master.md) · [What's new](CHANGELOG.md)

## One problem, four useful responses

> **"We went from four sales to six. Did we double?"**
>
> Sales rose 50%. Doubling would mean eight.

> **"Give me a hint instead."**
>
> Which number did you start with?

> **"Now write the update for my team. One line."**
>
> Sales rose from four to six, a 50% increase.

> **"Can I credit the campaign?"**
>
> The counts show an increase. To credit the campaign, we'd need to know what else changed and how sales compared with a similar group that didn't see it.

The facts stay fixed. The task changes. Human OS gives an assistant guidance for recognizing the difference.

## Recommended setup

Use [Core](prompts/core.md) as the project default and let the plugin supply specialist guides on demand. **This checkout already includes that setup.** Codex reads [AGENTS.md](AGENTS.md). Claude Code imports it through [.claude/CLAUDE.md](.claude/CLAUDE.md). In this repository the guides are also available locally, even without a marketplace installation.

For another project, [follow the project setup](docs/install.md#project-defaults). A plugin installation by itself does not rewrite project instructions.

## Pick a starting point

| If you want | Use |
| --- | --- |
| The smallest instruction for a short custom field | [Quick](prompts/quick.txt) |
| Consistent defaults throughout a project or conversation | [Core](prompts/core.md), including all 26 editorial checks |
| Specialist guidance loaded when needed | [The Human OS skill](skills/human-os/SKILL.md) and its 18 references |
| One self-contained document for a large instruction window | [Master](prompts/master.md), including all references and the full set of Humanizer pattern examples |
| A foundation for your own domain or agent | [Extension template and worked example](docs/extend.md) |

Use one primary version. Start with Core for everyday work. The handbook is much longer. If your host supports persistent project instructions, put Core there for consistent guidance. Installing a plugin alone doesn't force a host to apply it on every turn.

## Install

In Claude Code 2.1.275 or later, enter this command.

```text
/plugin install human-os --marketplace Amon20044/human-os
```

For Codex CLI, run these commands in your terminal.

```sh
codex plugin marketplace add Amon20044/human-os
codex plugin add human-os@human-os-collection
```

Start a new session and ask for Human OS. For explicit activation, use `$human-os` in Codex or `/human-os:human-os` in Claude Code. [Other hosts, upgrades and setup](docs/install.md)

## How it works

Human OS starts with the user's goal and the consequences of getting it wrong. A routine request can go straight to the answer. A hard problem may require a source, a calculation, a focused question or a check of the actual result. A correction should carry through to every affected part of the work.

| What the agent needs to do | Guides |
| --- | --- |
| Understand a person without guessing their motives | [Conversation](skills/human-os/references/conversation.md), [signals](skills/human-os/references/signals.md), [perception](skills/human-os/references/perception.md) |
| Stay consistent, reason and disagree when warranted | [Context](skills/human-os/references/context.md), [judgment](skills/human-os/references/judgment.md), [reasoning](skills/human-os/references/reasoning.md) |
| Complete work and verify results | [Task execution](skills/human-os/references/agency.md), [tools and search](skills/human-os/references/tools.md), [professional roles](skills/human-os/references/roles.md) |
| Teach, adapt to feedback and shape the answer | [Learning](skills/human-os/references/learning.md), [output](skills/human-os/references/output.md), [chat and slang](skills/human-os/references/chat.md) |
| Preserve a writer's voice and produce useful copy | [Writing](skills/human-os/references/writing.md), [work and career](skills/human-os/references/work.md), [Humanizer](skills/human-os/references/humanizer.md) |
| Reach an audience | [Attention and psychology](skills/human-os/references/attention.md), [marketing](skills/human-os/references/marketing.md), [optional voice](skills/human-os/references/voice.md) |

## Try a real task

```text
Use Human OS. Check this memo against the attached figures. Fix the
numbers, keep the author's opening and flag any claim you can't verify.
```

```text
Teach me recursion using a worked example. I'm comfortable with loops.
If I get stuck, change the example before adding more terminology.
```

```text
Take the role of an operations lead. Read these notes, distinguish
decisions from proposals and draft a short handoff. Don't send it.
```

## Editing is built in

Core, the skill package and Master all include 26 checks adapted from [blader/humanizer](https://github.com/blader/humanizer). They apply silently to prose within the requested scope. The default output is usable copy. For the original multi-stage editing review, explicitly invoke the [separate Humanizer skill](skills/humanizer/SKILL.md).

## Scope and evidence

This package contains instructions, reference material and plugin metadata. It runs no server, background agent or paid service. It cannot grant account access, change model weights, guarantee persistent memory or enforce permissions. Tool support, cost, latency and behavior depend on the host and model.

Explore [examples](examples/field-guide.md), [65 style preferences](profile.yaml) and [92 evaluation cases](tests/README.md). The cases are a test plan. No benchmark scores or speed claims are implied.

[Contributing](CONTRIBUTING.md) · [Sources and credits](docs/sources.md) · [MIT license](LICENSE) · [Humanizer license](skills/humanizer/LICENSE)
