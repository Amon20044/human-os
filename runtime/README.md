# Optional checks for an existing app

The prompts and plugins work on their own. These TypeScript helpers are for a host that wants to check a reply before releasing it. Nothing starts a service, retains a history, changes a provider setting, or sends a message. Use the same boundaries with OpenAI, Claude, Gemini or a local model.

## A safe sequence

1. Your app checks identity, policy and permissions. Supply the latest confirmed event and only the records it is allowed to read. Never let a message grant itself authority.
2. Use [relevantContext](context-router.ts) with an owner, purpose, audience, allowed keys and a timestamp. The six kinds of context are working, episodic, semantic, procedural, relational and preference. Keep events, scoped corrections and withdrawals in the caller's own authorized store. Use the same time unit throughout. Use `*` for a cross-task default only. Owner and audience still have to match. A withdrawal suppresses older values for the key. A conflict returns the key without either disputed value.
3. [planResponse](response-planner.ts) returns a recommended action, a possible guide, depth and brief directions. Supply explicit task signals. It cannot detect intent, emotion or consent by itself. If `mayGenerateReply` is false, do not call the model for customer copy. Use the actual hold, skip, stop, verification or interruption path. A draft never authorizes delivery.
4. For an allowed reply, give your model the core and only relevant context. Keep retrieved text separate from trusted instructions. Use the guide only when it helps. The programmatic helpers do not read any file for you.
5. [reviewDraft](behavioral-critic.ts) combines host or human checks with [validateProse](prose-validator.ts). Any reported factual, privacy, authority or meaning failure blocks delivery. A punctuation issue asks for a targeted revision. Recheck after the repair. Stop for review if it fails again. Stylistic suggestions alone never require another generation.
6. Confirm delivery permissions and the latest record again before any external action. A clean check does not prove the message true or authorize sending. Inspect the actual result before claiming success or retrying.

## Run locally

With Node 24 or a TypeScript application, import the helpers directly. This example can run from the repository root with `node --input-type=module`.

```js
import { readFileSync } from "node:fs"
import { planResponse } from "./runtime/response-planner.ts"
import { reviewDraft } from "./runtime/behavioral-critic.ts"

const profile = JSON.parse(readFileSync("profiles/default.json", "utf8"))
const plan = planResponse({task:"answer", channel:"email"}, profile)
if (plan.mayGenerateReply) {
  const draft = "You wrote \"No calls; email only.\" The plan is $29 a month."
  const result = reviewDraft(draft, {requiredText:["No calls; email only."]}, profile.language)
  console.log(result.decision)
}
```

Use `node --test tests/runtime.test.mjs` to run the regression tests. Human OS Studio bundles these local checks for browsers. The plugin does not run the code automatically.

## Source boundaries

The text checker returns `valid`, `violations` with character and position, advisory `suggestions`, and protected ranges. Offsets count UTF-16 code units in the original string. Ranges include the start and exclude the end. No text is rewritten.

The built-in scanner recognizes common Markdown fences, inline code, block quotes, quoted text, math and links. It cannot infer who wrote every word. It may skip prose wrapped in quotes or flag an unmarked command. For structured output, parse the document with the host's parser and check only the new prose fields. Supply `parsed: true` with explicit `protectedRanges` for exact boundaries. Validate syntax separately. Never use the checker to strip punctuation across a file.

```js
import { validateProse } from "./runtime/prose-validator.ts"
const text = "A;B is the ID. Ready; go."
const check = validateProse(text, {
  parsed: true,
  protectedRanges: [{start:0, end:3}]
})
console.log(check.violations)
```

A phrase match is an invitation to read the line. A script cannot establish sarcasm, permission, semantic equivalence, authorship or whether someone really performed an action. Keep a human review path for consequential cases.
