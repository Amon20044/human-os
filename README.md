![Human OS. Your words, on a good day.](assets/cover.svg)

# Human OS

Your best friend texts, **"I didn't get the job."**

AI starts listing interview tips. You were thinking, **"Oh, I'm so sorry. Want me to come over?"**

We made Human OS for moments like that. It's a free set of instructions that helps AI pay attention to who you're talking to, what they just said and how you usually sound. It works with the messages and examples you share.

## Try Human OS

Copy the text below into your usual AI chat. Add a message you want help with. If you have an old reply that sounds like you, include it as an example. Leave out private details.

```text
Write like me. Use the examples I give you. Keep my facts and my tone.
Consider who I'm talking to, what they know and what they need right now.
Pay attention to the latest reply, especially corrections and requests to stop.
If they want a price, give the price if you know it. If they want company,
skip the advice. Match how close we are. Don't invent details or promises.
Use plain words. Skip stock phrases, semicolons, em dashes, en dashes and
decorative symbols unless I ask. Keep exact quotes and code intact.
Give me just the words I'd send. Leave sending to me.
```

Try adding this.

> A client wrote "Just email me the price. No calls, please." The plan is $29 a month. Write a short reply to Alex.

A reply could be as simple as "Hi Alex, it's $29 a month. I'll keep this over email."

**Want to change how it sounds?** [Download Human OS Studio](https://raw.githubusercontent.com/Amon20044/human-os/main/studio/human-os.html). Save the page as an HTML file and open it in your browser. Try a preset, adjust the controls and choose **Copy instructions**. It works offline.

For a broader starting point that covers questions, decisions, writing and getting work done, paste the [Behavioral Constitution](prompts/constitution.md) into your chat. The full skill already includes it.

## Same you, different conversation

| When you're talking to | You might say |
| --- | --- |
| A friend | hey, lunch friday? |
| A client | Are you free for lunch on Friday? |
| A customer who already booked | You're all set for Friday. Here's the address. |
| Someone who interrupts a call with "Wait, I meant Friday" | Stop, listen, then say "Friday. Got it." |

You can give AI a role, too. A tutor might offer a hint. An editor might cut a paragraph. Tell it what you want to keep, especially the parts that sound like you.

## The same question can mean different things

"Is it ready?" can be a customer asking about pickup or a teammate waiting to launch. If the order is packed, the customer needs the pickup time. If a check is still running, your team needs to know what's pending. Give AI the details it can use. [See examples for different kinds of work](skills/human-os/references/situation.md).

## If your emails go out automatically

A customer replies "We already bought it." Tomorrow's email still asks them to buy it. That's an easy mistake to miss when you have a hundred follow-ups going out.

If your email tool uses AI to draft replies, put [these instructions](prompts/follow-up.txt) in its writing settings. Give it the latest conversation, the actual offer and one example of your writing. Try a few drafts before you turn on sending.

Human OS can flag a message to skip. Your email tool has to block the send. On calls, your voice app handles the microphone and interruptions.

For support tickets, appointment reminders and other routine work, use the [instructions for automated tasks](prompts/automation.txt). Test with delivery off. Make sure your tool can skip a duplicate, pause a risky action and keep private notes out of customer messages.

## Keep using it

- **In chat** you can save [the short instructions](prompts/quick.txt) in your AI's custom instructions.
- **For sales and marketing** see [first emails and follow-ups](skills/human-os/references/outreach.md) and [campaigns](skills/human-os/references/marketing.md).
- **For voice** see [how to handle pauses and interruptions](docs/voice.md).
- **For Claude Code or Codex** follow the [plugin instructions](docs/install.md#codex-cli).

Human OS is open source. It doesn't run a service or give AI access to your accounts. Your usual app's fees and limits still apply.

<details>
<summary>Explore the full skill</summary>

[Core instructions](prompts/core.md) | [Skill and guides](skills/human-os/SKILL.md) | [Full handbook](prompts/master.md) | [Style preferences](profile.yaml) | [Add a guide](docs/extend.md)

If you use Claude Code, you can install the plugin from GitHub.

```text
/plugin install human-os --marketplace Amon20044/human-os
```

The guides cover conversation, writing, research, teaching, decisions and working with tools. The editing checks draw on all 26 patterns from [blader/humanizer](https://github.com/blader/humanizer). For a full editing review, use the [separate Humanizer skill](skills/humanizer/SKILL.md).

[How it works](docs/behavior.md) | [Optional app checks](runtime/README.md) | [Compare replies](evals/README.md)

[Examples](examples/field-guide.md) | [Test cases](tests/README.md) | [Contributing](CONTRIBUTING.md) | [Sources and credits](docs/sources.md) | [MIT license](LICENSE) | [Humanizer license](skills/humanizer/LICENSE)

</details>
