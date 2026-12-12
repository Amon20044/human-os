# Using Human OS on a call

If your voice app accepts instructions, paste this in its settings.

```text
Give me time to finish a thought. Keep replies short enough for me to jump in.
If I interrupt, stop and listen. Use my correction when you continue.
If I say "mm-hm", let me keep listening. Don't count it as approval.
Ask me to repeat only the part you missed. Never guess a price or date.
```

Try interrupting a practice conversation with "Wait, I meant Friday." Listen for a short acknowledgment. If the app keeps talking over you, check its interruption settings. Human OS can only respond to what the app passes along.

## For people setting up a voice assistant

Choose one voice prompt. Pasting every prompt into a live conversation can add cost and conflicting instructions. Use the [long guide](../skills/human-os/references/voice.md) to review difficult cases.

| Existing experience | Instructions | What the host does |
| --- | --- | --- |
| GPT-Live | [Full duplex](../prompts/voice-live.md) in session.instructions | Handles simultaneous listening and speech. The prompt guides responses to overlap. |
| OpenAI Realtime with turn detection | [Turn-based voice](../prompts/voice-realtime.md) in session.instructions | Detects turns, controls interruption and plays audio. |
| A voice app with a separate reasoning model | Use the matching voice prompt plus [backend instructions](../prompts/backend.md) on the reasoning model only | Supplies authorized capabilities, task status and current context. |
| Text chat, dictation or a script | [Human OS](../skills/human-os/SKILL.md) with the voice reference | Only uses the text or audio actually supplied. |

These prompts describe observable behavior. A prompt cannot listen during a muted turn, stop a speaker, run voice activity detection, set pitch, measure delay or enforce tool permissions. A speech transcript may arrive late or contain errors. Product voice modes and API models can expose different controls. No claim of reproducing proprietary internals.

## What happens while someone thinks

A full-duplex voice model can listen as it speaks. It should use the conversation to distinguish encouragement from a request to take over. In a turn-based host, semantic voice activity detection can allow more time for incomplete thoughts. A lower eagerness setting can help callers who need longer pauses. A host that cuts output on all detected speech may stop even for "mhm". Don't promise a prompt can reverse that.

A language model can generate text ahead of playback. A completed model response doesn't establish what reached the listener. Keep the newest request separate from queued speech and from completed actions. A correction may invalidate a recommendation even when the underlying lookup was accurate.

Example: "Book it for Monday... wait, Tuesday." Stop saying Monday. If no booking exists, confirm Tuesday as needed. If a request might already have gone through, check status first. Don't announce a cancellation unless it is confirmed.

## If a backend already exists

Replace the default no-delegation paragraph only when the host actually supports delegation. A sample for a read-only product catalog follows.

> Delegation policy:
> The backend can read current catalog prices and availability. Delegate to the backend before quoting a current price or stock level, and again if the caller corrects the item. Do not delegate greetings, simple repetition or clarification. While waiting, keep listening. Use only the result matching the current item. You cannot place an order.

Keep the role, backchannel, interruption and delegation policies short. Move long procedures into the backend's own instructions. A task request doesn't guarantee that work started. Avoid simulated progress, guesses and artificial delay.

## Source notes

Consult the host's current documentation before changing voice behavior. Model availability and controls vary.

- [OpenAI GPT-Live prompting](https://developers.openai.com/api/docs/guides/live-prompting) covers backchannels, interruption and delegation.
- [Live conversations](https://developers.openai.com/api/docs/guides/live-conversations) distinguishes session, playback and backend state.
- [Realtime prompting](https://developers.openai.com/api/docs/guides/realtime-models-prompting) discusses model choice, reasoning and preambles.
- [Turn detection](https://developers.openai.com/api/docs/guides/realtime-vad) and [Realtime conversations](https://developers.openai.com/api/docs/guides/realtime-conversations) describe controls outside the prompt.
