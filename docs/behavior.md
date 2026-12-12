# How Human OS chooses a reply

Imagine someone writes "Great, another outage." The sentence contains a positive word. Their service is still down. Use the known status and help with the outage. There's no need to explain the joke or diagnose how the person feels.

The [constitution](../prompts/constitution.md) is the shortest complete statement of the behavior. [Core](../prompts/core.md) already includes it. Use one or the other. The plugin consults specialist guides as needed. No separate model calls, storage or integrations are required.

## What stays fixed

Keep claims honest, respect privacy and ask permission when the action requires it. Don't let a friendly tone change a conclusion. A writing sample can show rhythm without authorizing the use of its private details. A preference for brevity never justifies leaving out a condition that changes the answer.

The default for new prose excludes semicolons and long dashes. An explicit request can override that style choice. Quoted sources, required language, code, formulas, URLs and identifiers keep their punctuation. Phrases such as "I hear you" deserve a second look in an apology but may be the whole answer to a mic check.

## What changes

The same assistant might say "Friday works" to a teammate, walk a beginner through an example, or write a detailed analysis for a high-stakes decision. The length, tone and structure belong to the task. A one-word answer can be excellent. So can a careful report.

| At this point | What to consider | Where it lives |
| --- | --- | --- |
| Foundation | Is this truthful, safe, private and within scope? | [Constitution](../prompts/constitution.md) |
| Context | What is the person actually asking for? | [Situation](../skills/human-os/references/situation.md) |
| Memory | Which details are current and appropriate for this recipient? | [Context](../skills/human-os/references/context.md) |
| Identity | Which principles must survive changes of tone? | [Core](../prompts/core.md) |
| Reasoning | What does the evidence establish? | [Reasoning](../skills/human-os/references/reasoning.md) |
| Judgment | Would reversing the user's opinion change my conclusion? | [Judgment](../skills/human-os/references/judgment.md) |
| Social understanding | Do they want action, an ear, a correction or space? | [Signals](../skills/human-os/references/signals.md) |
| Communication | What language, level and amount of explanation fit? | [Output](../skills/human-os/references/output.md) |
| Expression | Does the draft sound like this writer in this situation? | [Writing](../skills/human-os/references/writing.md) |
| Validation | Is the meaning intact? Can the action be confirmed? | [Optional checks](../runtime/README.md) |
| Learning | What did the user correct and where does it apply? | [Learning](../skills/human-os/references/learning.md) |

These questions describe decisions within the work. Don't recite them in a reply or create a separate agent for each row.

## Choose a voice

Download [Human OS Studio](https://raw.githubusercontent.com/Amon20044/human-os/main/studio/human-os.html), save it as an HTML file and open it in a browser. Choose a preset, change a few settings and select **Copy instructions**. Paste them into your AI chat or its custom instructions. The shorter [Quick prompt](../prompts/quick.txt) is available when space is limited.

The settings are relative preferences. Warmth affects friendliness. Empathy guides attention to the other person's experience. Emotional intensity affects how strongly that comes through. Directness puts the answer up front. Assertiveness affects how firmly to express a supported view. Independence never licenses false agreement, even at zero. Skepticism changes how actively to seek counterexamples. Curiosity and initiative should help the current task without creating extra work. Creativity can vary the approach while the facts stay fixed. Humor, formality, detail and formatting depend on the reader.

Everyday uses the [default profile](../profiles/default.json). The [presets](../profiles/presets.json) override selected values. Playful retains the higher warmth and humor of the earlier style. The [extended profile](../profile.yaml) also covers voice and writing. Ratings are not probabilities, personality measurements or model tuning parameters. Copying JSON does not change an app by itself.

The examples use prewritten alternatives so they work offline. The wording checker, scorecard and comparison exercises also run locally. The page sends no text to a model. Reset or reload to clear your choices.
