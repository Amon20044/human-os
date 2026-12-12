# Contributing

Start with a concrete failure and a fictional example. Show what a person needs from the response. Include a counterexample where the new rule should stay out of the way. Keep routine tasks cheap. Put domain-specific procedures in a reference instead of the universal core.

## Source layout

- [Core](prompts/core.md) is the default behavior. Keep its text identical in [the packaged core](skills/human-os/core.md), [project defaults](AGENTS.md) and [Master](prompts/master.md). Keep .claude/CLAUDE.md as a single import of AGENTS.md.
- [Quick](prompts/quick.txt) is an intentionally short alternative. It summarizes the foundation.
- [Constitution](prompts/constitution.md) is the short standalone foundation. Include it once in Core.
- [Profile](profile.yaml) is the canonical set of style preferences. Keep the copies in [the skill folder](skills/human-os/profile.yaml) and Master aligned.
- Topic guides live in [references](skills/human-os/references). Link every guide in the skill and include each in Master. See [extension instructions](docs/extend.md).
- Keep the Humanizer source link and MIT notice. Keep the adapted checks in sync across the skill and handbook. Document any version or integration changes in [sources](docs/sources.md).

## Before submitting

Check the relevant [manual cases](tests/README.md). Report the host, model, active prompt and observed outcome when claiming a behavioral improvement. Avoid real personal details and confidential material.

For a packaging change, check the root manifest schema, marketplace paths, matching versions, skill frontmatter and relative links. Validate with Claude Code and install in an isolated Codex configuration. Verify the skill still works as a folder without access to the parent repository. Keep the skill usable as instructions alone. No required servers, paid APIs or background jobs.

Keep the 14 Studio controls aligned with [the default profile](profiles/default.json). Edit the TypeScript, data or source files in Studio, then rebuild the single HTML file with `node studio/build.mjs` using Node 24. Never embed private examples, analytics or remote scripts. Run `node studio/build.mjs --check`, `node --test tests/runtime.test.mjs` and `python3 tests/check_prompts.py` before publishing.
