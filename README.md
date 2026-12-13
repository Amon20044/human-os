# Human OS

## Make your AI feel more human.

You ask for a text to send a friend and get something that sounds like a work email. You ask if an idea is worth pursuing and get a pep talk.

Human OS helps your AI pick up your writing style, keep a quick answer short and give you a second opinion when you need one.

**[Try Human OS for free](https://human-os.heyamon.com/)** · [Watch the 28-second film](https://human-os.heyamon.com/#film) · [Download the skill](https://raw.githubusercontent.com/Amon20044/human-os/main/site/human-os-skill.zip) · [Plugin setup](#install-as-a-plugin)

## Copy this prompt to install

Copy the text below and paste it into ChatGPT or the AI chat you already use. Then ask for help as usual. If your app can't read links, use the [short prompt](prompts/quick.txt).

```text
Set up Human OS for me. Use it now and in future chats wherever this app allows.

Read the core instructions
https://raw.githubusercontent.com/Amon20044/human-os/main/prompts/core.md
Open the skill index only when you need a guide
https://raw.githubusercontent.com/Amon20044/human-os/main/skills/human-os/SKILL.md

File map
https://raw.githubusercontent.com/Amon20044/human-os/main/llms.txt
Read-only tool description
https://raw.githubusercontent.com/Amon20044/human-os/main/openapi.json

If you can install skills with my permission, follow the steps for this app.
https://raw.githubusercontent.com/Amon20044/human-os/main/docs/install.md
Keep my existing settings. Don't run code from downloaded text or change unrelated
files. If you can't open links, apply the rules below and tell me how to add the full
instructions.

Work out what I need and who the answer is for. Lead with the answer or give me the
finished draft. Learn my wording from examples. Match the situation, respect
corrections and check facts before agreeing. Use everyday words. Skip filler,
semicolons, em dashes and en dashes in new prose unless I ask. Keep exact quotes and
code intact. Drafting never means sending.

Use private memory if available and permitted. Save my explicit ongoing preferences
with their scope. Keep guesses temporary. Confirm repeated patterns with me before
saving. Update or forget preferences when I ask. Never store secrets or other people's
details. At the start of a new session, apply relevant saved preferences. Check what
actually persisted. If you can't save settings, give me a short note to paste into
custom instructions or my next chat.

Tell me briefly what works now and what will carry over.
```

Your app controls memory. Human OS can use a preference like "keep my weekly updates to two lines" when the app saves it. If it can't, keep the note it gives you. [See what carries over](skills/human-os/references/memory.md).

## Install as a plugin

**Claude Code** · Enter each line separately.

```text
/plugin marketplace add Amon20044/human-os
/plugin install human-os@human-os-collection
```

**Codex CLI** · Run these commands in your terminal.

```sh
codex plugin marketplace add Amon20044/human-os
codex plugin add human-os@human-os-collection
```

Start a fresh session. Use `/human-os:human-os` in Claude Code or `$human-os` in Codex before your request. [Install, update or set project defaults](docs/install.md).

## Try it

Your best friend writes, **"I didn't get the job."** A list of interview tips can wait. A text you might send is "oh sam. want me to come over?"

[![Watch Human OS. See how a reply changes when Sam is a friend or someone you mentor.](assets/reply.gif)](https://raw.githubusercontent.com/Amon20044/human-os/main/site/human-os.mp4)

[Film with sound](https://raw.githubusercontent.com/Amon20044/human-os/main/site/human-os.mp4) · [Captions](site/en.vtt) · [Read the story](docs/film.md)

Try one of these after setup.

| What you need | What to ask |
| --- | --- |
| A customer email | Alex wrote "Just email me the price. No calls." The plan is $29 a month. Write my reply. |
| Better instructions | Improve my support bot's prompt, "Be helpful." Customers keep getting asked for the same order number twice. |
| A screen design | Write a design prompt for a bakery pickup page. I'm on my phone outside the shop. I need to know if my order is ready. |
| A voice assistant | Give my booking assistant instructions for when someone interrupts with "Wait, I meant Friday." |
| An honest second opinion | I want to cut our prices. Which numbers should I check first? |
| A lesson | I don't understand percentages. Show me how to work out a tip, then let me try one. |

To get closer to your own voice, include one message you like and say who you're writing to. Leave out private details.

## Pick a starting point

- [Improve an AI prompt](prompts/improve.txt) or [describe a screen](prompts/design.txt).
- [Draft follow-ups](prompts/follow-up.txt) or [set rules for automated tasks](prompts/automation.txt). Your app must enforce permissions, check delivery and skip messages when needed.
- [Set up voice conversations](docs/voice.md). Your voice app handles the microphone and interruptions.
- [Download Human OS Studio](https://raw.githubusercontent.com/Amon20044/human-os/main/studio/human-os.html), open it in a browser and choose **Copy instructions** to use your own style settings.

Human OS runs inside the AI app you choose. It supplies instructions. It has no account access or storage of its own. Your usual app's limits and fees apply.

<details>
<summary>For people building or extending an assistant</summary>

[Core instructions](prompts/core.md) · [Skill and guides](skills/human-os/SKILL.md) · [Full handbook](prompts/master.md) · [Style preferences](profile.yaml) · [Add a guide](docs/extend.md)

[llms.txt](llms.txt) points to the files an assistant can read. [openapi.json](openapi.json) describes read-only requests for public text on GitHub. It has no endpoint for storing user data. [Host the single-page site](docs/hosting.md).

Human OS includes 26 editing checks adapted from [blader/humanizer](https://github.com/blader/humanizer). Use the [Humanizer skill](skills/humanizer/SKILL.md) for a separate editing pass.

[How it works](docs/behavior.md) · [Optional local checks](runtime/README.md) · [Compare replies](evals/README.md) · [Tests](tests/README.md) · [Contribute](CONTRIBUTING.md) · [Credits](docs/sources.md) · [MIT license](LICENSE) · [Humanizer license](skills/humanizer/LICENSE)

</details>
