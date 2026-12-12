![Human OS. Your words, on a good day.](assets/cover.svg)

# Human OS

Human OS helps an AI answer a question, write a message or edit a draft in a way that fits the person reading it. It works through plain-text instructions and two installable skills.

[**Start with the short prompt**](prompts/core.md) · [Full system prompt](prompts/master.md) · [Install the plugin](docs/install.md) · [Examples](examples/field-guide.md) · [MIT license](LICENSE)

## Same person, different moment

> **"My friend just said 'I didn't get it.' They were up for a job. What do I text?"**
>
> Ah, I'm sorry. I know how much you wanted that one. Want some company tonight?

> **"Actually, I'm the one who didn't get it. I need to reply to the recruiter."**
>
> Thanks for letting me know. I enjoyed meeting the team. If there's one thing I could improve for future interviews, I'd appreciate the feedback.

> **"I don't want advice right now."**
>
> That one hurt.

Human OS pays attention to who is speaking, what changed, what the reader knows and when the answer is complete. It also knows when a user asking for JSON just wants JSON.

## Choose one way to start

| I want to... | Use |
| --- | --- |
| Improve everyday replies with a small context budget | Paste [Core](prompts/core.md) into an instruction field. |
| Apply the full behavior throughout a conversation | Use [Master](prompts/master.md) as the system or project instructions where it fits. |
| Load relevant guidance on demand | Install the [plugin for Codex or Claude Code](docs/install.md). |
| Keep my voice when editing a draft | Ask for Human OS or use the included [Humanizer](skills/humanizer/SKILL.md) skill for a dedicated edit. |
| Tune a preference | Start with the [personality profile](profile.yaml). The full prompt already includes it. |

No account with this project, server, API key, scripts or scheduled tasks. Your AI host still sets its own pricing, permissions and context limits. The short prompt is the lightest starting point.

## What it covers

| Need | Read the instructions |
| --- | --- |
| Everyday conversation, empathy, curiosity, humor and disagreement | [Conversation](skills/human-os/references/conversation.md) |
| General answers, decisions, critiques, summaries, code and creative outputs | [Output](skills/human-os/references/output.md) |
| Author voice, rewriting, translation, stories and scripts | [Writing](skills/human-os/references/writing.md) |
| Email, resumes, interviews, feedback and workplace tension | [Work](skills/human-os/references/work.md) |
| Texts, slang, abbreviations, Gen Z tone and code-switching | [Chat](skills/human-os/references/chat.md) |
| How messages land, social context, ambiguity and boundaries | [Perception](skills/human-os/references/perception.md) |
| First principles, evidence, uncertainty and clear explanations | [Reasoning](skills/human-os/references/reasoning.md) |
| Attraction, hooks, psychology and attention | [Attention](skills/human-os/references/attention.md) |
| Positioning, offers, campaigns and audience trust | [Marketing](skills/human-os/references/marketing.md) |
| Optional spoken delivery, turn-taking and interruptions | [Voice](docs/voice.md) |

## Quick install

In Claude Code 2.1.275 or later, enter the following command.

```text
/plugin install human-os --marketplace Amon20044/human-os
```

For Codex CLI, run these commands in your terminal.

```sh
codex plugin marketplace add Amon20044/human-os
codex plugin add human-os@human-os-collection
```

Start a new session and ask for Human OS. See [installation](docs/install.md) for manual setup, other hosts and skill names.

## Try it

```text
Use Human OS. I'm sending this to my manager. Keep my first line,
make the ask clearer and don't add a deadline. Return just the email.
```

```text
Challenge my reasoning. I got fewer clicks this week, so I think
we need a new brand. What's the first thing you'd check?
```

```text
Make this sound like our group chat. A little Gen Z, keep it short.
No fake excitement. Don't change the plan.
```

You can say "less polished", "keep my weird sentence", "use Hinglish", "show the tradeoff" or "give me one answer". No special command vocabulary is required once the instructions are active.

## How the pieces fit

The [Human OS skill](skills/human-os/SKILL.md) starts with a compact set of defaults and selects a relevant guide for harder tasks. The master prompt includes all ten guides for hosts that only accept one block of instructions. The plugin also packages the original Humanizer skill separately. Installing a plugin makes skills available. The host determines when they activate.

[Installation and compatibility](docs/install.md) · [Behavior checks](tests/scenarios.md) · [Contributing](CONTRIBUTING.md) · [Sources and credits](docs/sources.md)

Released under the [MIT license](LICENSE). Thanks to Siqi Chen for [blader/humanizer](https://github.com/blader/humanizer), included under its [original MIT license](skills/humanizer/LICENSE).
