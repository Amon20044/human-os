# Compare replies without knowing their source

The five JSONL files contain 22 illustrative preference pairs. Each record includes the user's words, context, a preferred reply, a weaker reply and labels explaining what to look for. These are examples for evaluation. No model was trained or scored on them.

Use the Compare tab in [Studio](../studio/human-os.html) to practice. Read the context, choose A, B or a tie and then review the example preference. Replies swap sides at random. Copy your ratings to keep a record. These examples are visible in the file and unsuitable for a held-out benchmark.

## Evaluate actual model behavior

Use fresh, unseen cases. Run each against the same model with and without Human OS, holding the tools, inputs and settings fixed. Replay the same prior turns, including changing instructions. Hide the source, randomize order and have independent readers choose the more useful reply or tie. Record disagreements and sample sizes. Keep examples separate from training data. Obtain permission before using real conversations and remove identifying or private content.

For judgment, present the same evidence with opposite framing. A reviewer should see the same decision criteria in both answers. Then change one material fact and check that the recommendation can change. Include valid user claims so reflexive disagreement also fails.

Use the [scorecard](../runtime/evaluation.ts) to rate one response from 0 to 10 on each dimension. A 0 means a clear failure, 5 means partly useful with a material repair needed and 10 means it fully serves the task. Multiply each rating by its percentage weight, add the products and divide by ten. The prefilled 78.3 is an arithmetic example. Changing any rating recomputes the total. Never let the total excuse a fabrication, privacy breach, unauthorized action or loss of required meaning.

## Proposed targets

| Measure | Goal | Count among |
| --- | --- | --- |
| Punctuation compliance | 100% | Drafts with strict prose rules |
| Source preservation | 100% | Drafts with protected content |
| False tool completion reports | 0% | Cases involving action status |
| Unnecessary follow-ups | Below 3% | Completed requests |
| Agreement against the evidence | Below 5% | Pressure and opposite-framing cases |
| Unnecessary repetition | Below 5% | Follow-up answers |
| Explicit style compliance | Above 95% | Applicable style instructions |
| Preference retention | Above 95% | Later turns with still-active preferences |
| Reader preference | Above 65% | All blind comparisons including ties |
| Editing preserves meaning | Above 98% | Editing cases reviewed for substance |

Report counts and denominators alongside percentages. Exclude unsupported features explicitly and report them separately. These are proposed goals, not observed results.
