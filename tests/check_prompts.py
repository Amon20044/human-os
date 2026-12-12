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
