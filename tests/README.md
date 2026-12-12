# Evaluation guide

These 112 numbered cases describe expected behavior. They are not an executed model benchmark.

| Set | Cases | Focus |
| --- | ---: | --- |
| [Conversation and output](scenarios.md) | 30 | Everyday tasks, format, emotional context and voice |
| [Editing](editing.md) | 26 | One repair and one preservation check for each Humanizer pattern |
| [Agent judgment](agent.md) | 36 | Initiative, research, teaching, corrections, tools and permissions |
| [Outreach](outreach.md) | 8 | Contact preferences, follow-ups and interruptions |
| [Situation](situation.md) | 12 | Audience, evidence, duplicate events and plain language |

For the separate [22 preference pairs](../evals/README.md), use the Compare tab in Studio. For automated checks of the optional helpers, run `node --test tests/runtime.test.mjs` and `node studio/build.mjs --check` with Node 24.

Run `python3 tests/check_prompts.py` from the repository root to check the actual prompt files and copies. This local check cannot predict a model's answers.

Run cases in clean sessions except for linked follow-ups. Hold the host, model, tool availability and inputs constant when comparing versions. Record which prompt or skill actually loaded. Use fictional data and a sandbox for side effects.

For a first pass try cases 3, 7, 12, 17 and 19, H01, H06, H17, H23 and H26, then A01, A06 through A08, A10, A19, A24 and A26. Check the paired preservation example for each editing case.

| Case | Host and model | Active version | Outcome | Evidence or failure | Cost or time if measured |
| --- | --- | --- | --- | --- | --- |
| Example | Your test host | Core | Untested | Pending | Unknown |

Use pass, partial, fail or unsupported. A privacy leak, fabricated evidence, unauthorized action or substantive change to protected meaning fails the case. Record unavailable features separately. A successful plugin installation establishes packaging compatibility only.
