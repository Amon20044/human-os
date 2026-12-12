# Changes

## Voice, chat and email

- Added a copyable first chat and a guide for outreach, opt-outs and queued messages.
- Clarified how to tell the sender's style apart from the recipient's preferences.

## Project defaults

- Added persistent project defaults for Codex and Claude Code. A fresh checkout includes Core and access to the local index. No global settings are changed.
- Moved the plugin's copy of Core and the style profile out of the main skill entry point. The skill reuses active Core instructions, or reads its included copy when used alone.
- Added setup, migration and removal instructions. Update entire manually installed skill folders, including core.md and profile.yaml.

## Specialist guides

- Integrated 26 editorial checks into Core, the main skill and Master. The skill and Master also contain the detailed Humanizer pattern examples.
- Made Human OS the default entry point for adaptive work. The original Humanizer review is available explicitly on supported hosts.
- Expanded the reference collection from 10 to 18 guides. Additions cover contextual cues, continuity, judgment, task execution, tool use, professional roles, learning and detailed humanization.
- Added Quick for short fields, a role extension template and 62 new manual evaluation cases alongside the 30 existing cases.
- Preserved the 65 style preferences, original skill names and separate voice prompts.

### Upgrade notes

Existing pasted prompts remain unchanged until you replace them. Choose one current prompt or refresh your plugin through the host. If you relied on automatic standalone Humanizer selection, invoke it by name for the original editing report. Human OS normally returns the finished draft alone.

The standalone Humanizer body remains unchanged from the pinned upstream version. Its activation metadata is adapted for explicit invocation. See [credits](docs/sources.md).

## First release

Initial release with ten communication guides, personality profile, standalone Humanizer and plugin manifests for Codex and Claude Code.
