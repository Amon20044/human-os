# Use Human OS

## Any chat or instruction field

Open [Core](../prompts/core.md) or [Master](../prompts/master.md), select the raw file and copy its contents. Use one version. Put it in the host's system, project or custom instructions where supported. If you only have a chat box, paste the prompt before the task in that conversation. For short fields, paste the compact instruction below.

> Answer the actual request in language that fits the reader. Be warm, candid and specific. Keep facts, uncertainty and the author's voice intact. For a draft, give the copy directly. For a decision, recommend one option and explain why. For a vent, listen without forcing advice. Use slang only where welcome. Avoid stock openings, corporate filler, decorative punctuation and unnecessary follow-ups. Never invent personal experiences, sources or results. Stop when the need is met.

Custom instructions and skills have different scopes. For consistent behavior throughout a chat, use a persistent instruction field provided by your host. A skill may require explicit invocation. Higher-priority instructions and host safety controls still apply.

## Codex CLI

In a terminal with plugin support, run these two commands.

```sh
codex plugin marketplace add Amon20044/human-os
codex plugin add human-os@human-os-collection
```

Start a fresh session. Ask for "$human-os" with your task or choose the skill in the host's picker. Use "$humanizer" for the original editing workflow. If your version lacks marketplace support, copy the entire [human-os skill folder](../skills/human-os) into your project's .agents/skills/ directory. Keep the references subdirectory.

## Claude Code

Inside Claude Code, enter each command separately.

```text
/plugin marketplace add Amon20044/human-os
/plugin install human-os@human-os-collection
```

In a fresh session try the namespaced skills.

```text
/human-os:human-os Rewrite this for a client. Keep the date and uncertainty.
/human-os:humanizer Lightly edit this draft and preserve my phrasing.
```

For a temporary local checkout, run `claude --plugin-dir ./human-os` from its parent. For a host accepting uploaded Agent Skills, zip the human-os folder inside skills/ with SKILL.md and references/ intact. Don't upload the entire repository as a single skill. A Claude Code marketplace is separate from the Claude chat interface.

## OpenAI and other hosts

The root [plugin.json](../plugin.json) follows the portable Agent Plugins manifest. The repository also contains a Codex compatibility manifest and a Claude Code manifest. This is a self-hosted GitHub marketplace. There is no claim of approval or listing in a provider's public directory.

In the OpenAI Responses API, place the selected prompt in instructions and the user's request in input. Include the instructions on later requests as needed, including when using previous_response_id. Keep untrusted documents in input. For hosts with separate system and user messages, keep the same separation.

For a connected file system or Model Context Protocol (MCP) client, the Markdown files are ordinary reference material. If your host already has access, direct it to read the selected skill and follow the relative reference links. No MCP server, filesystem access, connector permissions or model credentials come with this plugin. Never grant broad access just to load a prompt.

For spoken tasks only, see [voice compatibility](voice.md).

## Customize and verify

The [profile](../profile.yaml) expresses preferences. To change the installed behavior, edit the matching block in the skill or prompt you actually use. The YAML file isn't executed. Keep sensitive examples in your own private instructions. Public contributions should use fictional data.

Try the [behavior checks](../tests/scenarios.md) in a fresh chat. If a result sounds wrong, check whether the host loaded the skill, whether another instruction conflicts, and whether the examples reflect the intended audience. Avoid stacking multiple versions of the same prompt.

[OpenAI plugins](https://developers.openai.com/plugins/build/plugins) | [Codex skills](https://developers.openai.com/codex/skills) | [OpenAI text generation](https://developers.openai.com/api/docs/guides/text) | [Claude Code plugins](https://code.claude.com/docs/en/plugins-reference)
