"""Check the installed instructions and their copies without a model call."""
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
skill = root / "skills/human-os"
prompts = root / "prompts"
read = lambda p: p.read_text(encoding="utf-8")
core = read(prompts / "core.md")
master = read(prompts / "master.md")
index = read(skill / "SKILL.md")
profile = read(root / "profile.yaml")
assert core.count(read(prompts / "constitution.md")) == 1
assert read(skill / "core.md") == core
assert read(root / "AGENTS.md").startswith(core)
assert read(skill / "profile.yaml") == profile
assert master.count(core) == master.count(profile) == 1
assert len(read(prompts / "quick.txt")) <= 1500
for guide in (skill / "references").glob("*.md"):
    assert master.count(read(guide)) == 1, guide
    assert index.count("references/" + guide.name) == 1, guide
editing = read(root / "skills/humanizer/SKILL.md")
patterns = editing.split("## A. Staging", 1)[1].split("## When not to act", 1)[0].strip()
assert patterns in read(skill / "references/humanizer.md")
assert read(root / "skills/humanizer/LICENSE").strip() in master
assert re.findall(r"^### (\d+)\. ", patterns, re.M) == [str(i) for i in range(1, 27)]
for entry in [*prompts.glob("*.md"), *prompts.glob("*.txt"), skill / "SKILL.md",
              root / "skills/humanizer/SKILL.md", root / "AGENTS.md"]:
    text = read(entry).lower()
    for rule in ["semicolons", "em dashes", "en dashes"]:
        assert rule in text, (entry, rule)
for file in [root / "AGENTS.md", *prompts.glob("*.*"), *(root / "skills").rglob("*.md")]:
    for n, line in enumerate(read(file).splitlines(), 1):
        assert not re.search(r"[\x3b\u2013\u2014\u2018\u2019\u201c\u201d\u2026]", line), (file, n)
print("Prompt copies, guide links, editing checks and punctuation passed.")

import json
from zipfile import ZipFile

site = root / 'site'
api = json.loads(read(root / 'openapi.json'))
assert api['servers'] == [{'url':'https://raw.githubusercontent.com/Amon20044/human-os/main'}]
assert all(set(methods) == {'get'} for methods in api['paths'].values())
assert len({methods['get']['operationId'] for methods in api['paths'].values()}) == len(api['paths'])
for path in api['paths']:
    file = (root / path.lstrip('/')).resolve()
    assert root in file.parents and file.is_file(), path
for file in ('llms.txt', 'openapi.json', 'assets/mark.svg', 'prompts/install.txt'):
    assert read(root / file) == read(site / Path(file).name)
for file in ('llms.txt','prompts/install.txt'):
    for path in re.findall(r'https://raw.githubusercontent\.com/Amon20044/human-os/main(/[^\s)]+)', read(root / file)):
        assert path in api['paths'] or path == '/openapi.json', path
assert read(prompts / 'install.txt').strip() in read(root / 'README.md')
copies = json.loads(read(site / 'prompts.js').split(' = ',1)[1])
for key in ('install','quick'):
    assert copies[key] == read(prompts / (key+'.txt')).strip()
with ZipFile(site / 'human-os-skill.zip') as archive:
    contents = {f.relative_to(skill.parent).as_posix():f.read_bytes()
                for f in skill.rglob('*') if f.is_file() and f.suffix in ('.md','.yaml')}
    assert contents == {name:archive.read(name) for name in archive.namelist()}
for name in ('plugin.json','.claude-plugin/plugin.json','.codex-plugin/plugin.json','profiles/default.json'):
    assert 'version' not in json.loads(read(root / name))
assert 'version' not in json.loads(read(root / '.claude-plugin/marketplace.json'))['plugins'][0]
print("Website prompts, file map, public read-only operations, ZIP and manifests passed.")

with ZipFile(root / 'downloads/human-os-site.zip') as archive:
    assert 'index.html' in archive.namelist() and archive.testzip() is None
    for name in archive.namelist():
        assert Path(name).name == name
        assert archive.read(name) == (site / name).read_bytes(), name
print("Cloudflare site ZIP passed.")
