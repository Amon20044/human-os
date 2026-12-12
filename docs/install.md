# Use Human OS

## Any chat or instruction field

Pick the smallest version that fits your task. Use [Quick](../prompts/quick.txt) for a short custom field. [Core](../prompts/core.md) includes the full set of 26 concise prose checks. [Master](../prompts/master.md) is a much longer handbook with all 18 guides. Check the host's instruction size limit before pasting.

Open the raw file, copy the text and put it in the host's system, project or custom instructions. If you only have a chat box, paste the prompt before the task in that conversation. Don't stack multiple versions. A current background instruction can say "Use Human OS as the default approach for this project and consult specialist guides only when they help." The host still needs the actual skill or prompt available.

Custom instructions and skills have different scopes. For consistent behavior throughout a chat, use a persistent instruction field provided by your host. A skill may require explicit invocation. Higher-priority instructions and host safety controls still apply.

## Codex CLI

In a terminal with plugin support, run these two commands.

```sh
codex plugin marketplace add Amon20044/human-os
codex plugin add human-os@human-os-collection
```

Start a fresh session. Ask for "$human-os" with your task or choose the skill in the host's picker. Explicitly request "$humanizer" for the separate upstream review workflow. Human OS already applies all 26 checks to prose by default. If your version lacks marketplace support, copy the entire [human-os skill folder](../skills/human-os) into your project's .agents/skills/ directory. Keep the references subdirectory.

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

## Upgrading from 1.0

If you pasted instructions, replace the old copy. For a manually installed skill, replace the whole folder after preserving any personal edits. For marketplace installations, refresh the marketplace and update the plugin through your host. Check for version 2.0.0 and start a fresh session.

Claude Code terminal commands:

```sh
claude plugin marketplace update human-os-collection
claude plugin update human-os@human-os-collection
```

Codex CLI commands:

```sh
codex plugin marketplace upgrade human-os-collection
codex plugin add human-os@human-os-collection
```

The standalone Humanizer skill now requests explicit invocation in Claude Code and Codex. Its own original review format can include a first draft, observed patterns and final draft. For finished copy only, use Human OS. Activation behavior varies across hosts.

## OpenAI and other hosts

The root [plugin.json](../plugin.json) follows the portable Agent Plugins manifest. The repository also contains a Codex compatibility manifest and a Claude Code manifest. This is a self-hosted GitHub marketplace. There is no claim of approval or listing in a provider's public directory.

In the OpenAI Responses API, place the selected prompt in instructions and the user's request in input. Include the instructions on later requests as needed, including when using previous_response_id. Keep untrusted documents in input. For hosts with separate system and user messages, keep the same separation.

For a connected file system or Model Context Protocol (MCP) client, the Markdown files are ordinary reference material. If your host already has access, direct it to read the selected skill and follow the relative reference links. No MCP server, filesystem access, connector permissions or model credentials come with this plugin. Never grant broad access just to load a prompt.

For search and existing tools see [tool guidance](../skills/human-os/references/tools.md). To adapt a role, see [extension instructions](extend.md). For spoken tasks only, see [voice compatibility](voice.md).

## Customize and verify

The [profile](../profile.yaml) expresses preferences. To change the installed behavior, edit the matching block in the skill or prompt you actually use. The YAML file isn't executed. Keep sensitive examples in your own private instructions. Public contributions should use fictional data.

Try the [behavior checks](../tests/README.md) in a fresh chat. If a result sounds wrong, check whether the host loaded the skill, whether another instruction conflicts, and whether the examples reflect the intended audience. Avoid stacking multiple versions of the same prompt.

[OpenAI plugins](https://developers.openai.com/plugins/build/plugins) | [Codex skills](https://developers.openai.com/codex/skills) | [OpenAI text generation](https://developers.openai.com/api/docs/guides/text) | [Claude Code plugins](https://code.claude.com/docs/en/plugins-reference)
