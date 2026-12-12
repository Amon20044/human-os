# Use Human OS

## Install from a prompt

Copy the [install prompt](../prompts/install.txt) into your AI. It can use the linked files when your app supports links. If the app can't read GitHub, copy the [short instructions](../prompts/quick.txt) directly into its custom instructions or paste them at the beginning of a chat. If the app accepts skills, download [the skill ZIP](https://raw.githubusercontent.com/Amon20044/human-os/main/site/human-os-skill.zip).

To test what carries over, ask it to remember "For project updates, lead with the blocker". Check the private setting if your app exposes it, then start a fresh chat and ask for an update from a few facts. You can change or remove the preference in that app. [What Human OS learns](../skills/human-os/references/memory.md).

## Start in a chat

Copy the [short instructions](../prompts/quick.txt) into your usual chat. Below them, paste a message and say who it is for. Try "A customer just replied that they already bought it. Should I send the next sales email?"

To keep using it, save the text in your app's custom instructions if it has them. For an email tool, use [the follow-up instructions](../prompts/follow-up.txt) with automatic sending off while you test. For calls, start with [voice setup](voice.md).

The rest of this page is for people who want to install a plugin or change project settings.

## Personalize the way AI replies

Open [Human OS Studio](https://raw.githubusercontent.com/Amon20044/human-os/main/studio/human-os.html) as a downloaded HTML file. Select a preset and choose **Copy instructions**. Paste this in your chat as a standalone prompt. If you prefer the plain default, use the [constitution](../prompts/constitution.md). The full skill already includes these principles. [Read how the preferences work](behavior.md).

## When your tool acts on its own

Paste [the automation instructions](../prompts/automation.txt) in your tool's AI instructions. Set what the tool may actually do in its own permissions. Give it only the current record, relevant thread, approved rules and result of any prior attempt.

Try an ordinary request, a duplicate and a late correction with delivery disabled. Check what the tool does in each case. A system that sends every response needs a separate way to stop delivery before you switch it on. If it has none, use drafts.

## Project defaults

Use Core as a persistent foundation plus the plugin for specialist requests. In this checkout, [AGENTS.md](../AGENTS.md) contains Core and a short instruction about using the guides. [.claude/CLAUDE.md](../.claude/CLAUDE.md) imports that same file. Start a new trusted session in the checkout. No global configuration change is required. The local guide index works without an installed plugin when the agent can read project files.

### Use in another project

1. Install the plugin for your host using the commands below. For a project without marketplace access, copy the entire skills/human-os folder into the same relative location in the target project, provided that location is free.
2. For Codex, add the contents of [AGENTS.md](../AGENTS.md) to the target project's AGENTS.md once. Merge with existing instructions. Preserve project-specific requirements and any existing override files.
3. For Claude Code in the same project, add a single line containing `@AGENTS.md` to the root CLAUDE.md if that file is not already loaded. On a Claude-only project you may put the contents of AGENTS.md directly into CLAUDE.md instead. Keep just one copy of Core in active instructions.
4. Restart in the project. For a simple reply, Core should be sufficient. For a task needing specialist guidance, the skill can consult a focused reference. If automatic selection is unavailable, invoke the skill explicitly. Never paste Master on top of Core.

To remove the default, remove only the Human OS section and any import you added solely for it. Leave existing project instructions intact. An installed plugin is managed separately through its host.

### Check the setup

In Codex versions supporting `codex debug prompt-input`, inspect the initial prompt locally. Look for one Human OS | Core heading and no full specialist guide bodies. Avoid sharing the raw prompt because it can contain private project instructions. In Claude Code, inspect the active instruction files with `/memory`. Host settings, project trust, context limits and directory overrides can affect discovery.

See [Codex project instructions](https://developers.openai.com/codex/guides/agents-md) and [Claude Code memory](https://code.claude.com/docs/en/memory).

## Any chat or instruction field

Pick the smallest version that fits your task. Use [Quick](../prompts/quick.txt) for a short custom field. [Core](../prompts/core.md) includes the full set of 26 concise prose checks. [Master](../prompts/master.md) is a much longer handbook with all the guides. Check the host's instruction size limit before pasting.

Open the raw file, copy the text and put it in the host's system, project or custom instructions. If you only have a chat box, paste the prompt before the task in that conversation. Don't stack multiple versions. A current background instruction can say "Use Human OS as the default approach for this project and consult specialist guides only when they help." The host still needs the actual skill or prompt available.

Custom instructions and skills have different scopes. For consistent behavior throughout a chat, use a persistent instruction field provided by your host. A skill may require explicit invocation. Higher-priority instructions and host safety controls still apply.

## Codex CLI

In a terminal with plugin support, run these two commands.

```sh
codex plugin marketplace add Amon20044/human-os
codex plugin add human-os@human-os-collection
```

Start a fresh session. Ask for "$human-os" with your task or choose the skill in the host's picker. Explicitly request "$humanizer" for the separate editing skill. Human OS already applies all 26 checks to prose by default. If your version lacks marketplace support, copy the entire [human-os skill folder](../skills/human-os) into your project's .agents/skills/ directory. Keep the references subdirectory.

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

For a temporary local checkout, run `claude --plugin-dir ./human-os` from its parent. For a host accepting uploaded Agent Skills, zip the human-os folder inside skills/ with SKILL.md, core.md, profile.yaml, agents/ and references/ intact. Don't upload the entire repository as a single skill. A Claude Code marketplace is separate from the Claude chat interface.

## Updating Human OS

If you pasted instructions, replace the old copy. For a manually installed skill, replace the whole folder after preserving any personal edits. For marketplace installations, refresh the marketplace and update the plugin through your host. Refresh any manually copied project instructions too. Start a fresh session.

Run these commands in Claude Code.

```sh
claude plugin marketplace update human-os-collection
claude plugin update human-os@human-os-collection
```

Codex CLI commands:

```sh
codex plugin marketplace upgrade human-os-collection
codex plugin add human-os@human-os-collection
```

The standalone Humanizer skill now requests explicit invocation in Claude Code and Codex. It returns finished copy by default. Ask for an editing review to see a draft, the issues and a final pass. Activation behavior varies across hosts.

## OpenAI and other hosts

The root [plugin.json](../plugin.json) follows the portable Agent Plugins manifest. The repository also contains a Codex compatibility manifest and a Claude Code manifest. This is a self-hosted GitHub marketplace. There is no claim of approval or listing in a provider's public directory.

In the OpenAI Responses API, place the selected prompt in instructions and the user's request in input. Include the instructions on later requests as needed, including when using previous_response_id. Keep untrusted documents in input. For hosts with separate system and user messages, keep the same separation.

For a connected file system or Model Context Protocol (MCP) client, the Markdown files are ordinary reference material. If your host already has access, direct it to read the selected skill and follow the relative reference links. No MCP server, filesystem access, connector permissions or model credentials come with this plugin. Never grant broad access just to load a prompt.

For search and existing tools see [tool guidance](../skills/human-os/references/tools.md). To adapt a role, see [extension instructions](extend.md). For spoken tasks only, see [voice compatibility](voice.md).

## Customize and verify

The [profile](../profile.yaml) expresses preferences. To change the installed behavior, edit the profile in the skill folder or the matching block in Master. For a preference that should always apply, add it to your project instructions. The YAML file isn't executed. Keep sensitive examples in your own private instructions. Public contributions should use fictional data.

Try the [behavior checks](../tests/README.md) in a fresh chat. If a result sounds wrong, check whether the host loaded the skill, whether another instruction conflicts, and whether the examples reflect the intended audience. Avoid stacking multiple versions of the same prompt.

[OpenAI plugins](https://developers.openai.com/plugins/build/plugins) | [Codex skills](https://developers.openai.com/codex/skills) | [OpenAI text generation](https://developers.openai.com/api/docs/guides/text) | [Claude Code plugins](https://code.claude.com/docs/en/plugins-reference)
