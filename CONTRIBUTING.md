# Contributing

Start with a real communication problem and a fictionalized example. Say what changed for the reader. Keep the smallest useful instruction. If a new rule forbids a common phrase, include a case where the phrase should survive.

The core lives in [prompts/core.md](prompts/core.md). Specialist guides live in [references](skills/human-os/references). Keep the skill's core and profile aligned with those files. The [master prompt](prompts/master.md) contains the core, profile and all reference guides for use outside a plugin. Update the matching sections when editing. Preserve the separately licensed Humanizer snapshot.

Add an example to the [manual checks](tests/scenarios.md). Test both the intended improvement and a case that should remain unchanged. Note your host and model if you report results. Avoid real contact details, private conversations, API keys and confidential documents.

For packaging changes, validate the manifest with Claude Code and test installation from a local marketplace in Codex. Keep the package instruction-only. Do not add background processes or required network services.
