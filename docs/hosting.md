# Host the Human OS page

[Download the Cloudflare ZIP](https://raw.githubusercontent.com/Amon20044/human-os/main/downloads/human-os-site.zip). Choose direct upload in Cloudflare Pages and drop in the ZIP as it is. The film and captions are included.

Publish the contents of [site](../site) with index.html at the top level. The page, example replies, captions, fonts and film live together. The examples are written in advance. Visitors do not send any messages to an AI. The page has no analytics or sign-in.

For Cloudflare Pages, choose a direct upload of the folder or connect the repository. For a Git build, choose no framework, leave the build command empty and set the output directory to `site`. Serve over HTTPS for the copy button. If clipboard access is blocked, the text opens for manual copying.

After publishing, try both replies, open the film, turn on captions, copy an example and download the skill. The page links to the public GitHub repository for its source. The read-only OpenAPI file uses GitHub as its server. The local copies of llms.txt and openapi.json also work from the site root.

## Keep the files together

When changing instructions, edit the source prompts, then run `python3 scripts/package_site.py` from the repository root. This updates the site's prompt data, file map, OpenAPI description, mark, skill ZIP and Cloudflare ZIP. Refresh the install block in README.md if the prompt changes. Run `python3 tests/check_prompts.py`.

For local testing run `python3 -m http.server 3000 --directory site` and open http://localhost:3000. Some browsers restrict captions when opening the HTML directly as a local file.
