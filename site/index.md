# Human OS | Make your AI feel more human.

[Human OS](https://human-os.heyamon.com/) helps the AI you already use pick up your writing style, judge how much detail you need and question an idea when you ask for an honest opinion. It's free and open source.

## How do I install it?

Copy the [install prompt](https://human-os.heyamon.com/install.txt) into an AI chat. If the app can't open links, use the [short prompt](https://human-os.heyamon.com/quick.txt). To use a skill upload, [download the skill ZIP](https://human-os.heyamon.com/human-os-skill.zip). See the [full setup guide](https://github.com/Amon20044/human-os/blob/main/docs/install.md) for project settings.

In Claude Code, enter each command separately.

```text
/plugin marketplace add Amon20044/human-os
/plugin install human-os@human-os-collection
```

In the Codex CLI, run the following commands.

```sh
codex plugin marketplace add Amon20044/human-os
codex plugin add human-os@human-os-collection
```

Start a new session and use /human-os:human-os in Claude Code or $human-os in Codex before your request.

## How does Human OS adapt a reply?

Tell the AI who you're writing to and give it an example of your own words. When Sam writes "I didn't get the job", a best friend might reply "oh sam. want me to come over?" A mentor might say "I'm sorry, Sam. Want to talk through the interview?" These are illustrative replies.

## What does it remember?

Your AI app controls memory and access to tools. Human OS asks it to respect corrections and keep confirmed preferences in authorized private settings. If the app can't save them, keep the note it gives you. The website uses written examples and has no chat history or sign-in.

## What does it cost?

Human OS is free under the [MIT license](https://github.com/Amon20044/human-os/blob/main/LICENSE). Your AI provider's fees and limits still apply.

[Human OS | The reply](https://human-os.heyamon.com/#film) or [read the transcript](https://human-os.heyamon.com/transcript.txt). Find the [source and credits](https://github.com/Amon20044/human-os) and [file index](https://human-os.heyamon.com/llms.txt).
