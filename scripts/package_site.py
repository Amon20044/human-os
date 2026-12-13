"""Refresh the static site and the skill download with Python alone."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo
import json

root = Path(__file__).resolve().parents[1]
site = root / 'site'
site.mkdir(exist_ok=True)
for name in ['llms.txt', 'openapi.json', 'assets/mark.svg', 'prompts/install.txt', 'prompts/quick.txt']:
    (site / Path(name).name).write_bytes((root / name).read_bytes())
prompts = {k: (root / 'prompts' / (k + '.txt')).read_text(encoding='utf8').strip()
           for k in ('install', 'quick')}
(site / 'prompts.js').write_text('window.humanOS = ' + json.dumps(prompts, indent=2) + '\n', encoding='utf8')
with ZipFile(site / 'human-os-skill.zip', 'w') as archive:
    for path in sorted((root / 'skills/human-os').rglob('*')):
        if path.is_file() and path.suffix in {'.md', '.yaml'}:
            member = ZipInfo(path.relative_to(root / 'skills').as_posix())
            member.external_attr = 0o100644 << 16
            archive.writestr(member, path.read_bytes(), compress_type=ZIP_DEFLATED)

# Keep the public download independent of a running preview. Only publish site assets.
downloads = root / 'downloads'
downloads.mkdir(exist_ok=True)
files = (
    '_headers', 'index.md', 'quick.txt', 'robots.txt', 'sitemap.xml', 'transcript.txt',
    'icon.png', 'share.jpg', 'sans-bold.woff2', 'sans.woff2', 'serif-italic.woff2', 'serif.woff2',
    'index.html', 'app.js', 'style.css', 'type.css', 'prompts.js', 'install.txt',
    'faces.webp', 'mark.svg', 'poster.jpg', 'human-os.mp4', 'en.vtt',
    'human-os-skill.zip', 'llms.txt', 'openapi.json',
)
with ZipFile(downloads / 'human-os-site.zip', 'w') as archive:
    for name in files:
        member = ZipInfo(name)
        member.external_attr = 0o100644 << 16
        archive.writestr(member, (site / name).read_bytes(), compress_type=ZIP_DEFLATED)
