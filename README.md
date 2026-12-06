# Listenara Website

Static GitHub Pages site for `https://listenara.com`.

## Current Status

- Public website repo: `Avenrow/listenara.com`.
- Custom domain: `listenara.com` is configured in GitHub Pages.
- Porkbun DNS: apex `A` records and the `www` CNAME point to GitHub Pages.
- HTTPS: `https://listenara.com` is served with HTTPS enforcement.
- HTTP: `http://listenara.com` redirects to HTTPS.
- Current release: Listenara 1.0.4 (Build 10), published on 2026-12-06.
- The update manifest links the published DMG and SHA-256 sidecar.
- Previous public release: Listenara 1.0.3 (Build 9), published on 2026-12-06.
- Previous public release: Listenara 1.0.2 (Build 8), published on 2026-12-05.
- Previous public release: Listenara 1.0.1 (Build 7), published on 2026-08-22.
- Previous verified public release: `Listenara 1.0.0 (Build 6)`, published on
  2026-08-20.

## Publish Source

- Keep the Listenara app source private.
- Maintain the separate public website repository at `Avenrow/listenara.com`.
- Copy only this `site/` folder's allowlisted contents into that repository.

Validate source and customer metadata with:

```bash
scripts/check-release-consistency.sh
```

Run the local artifact gates before publication or export:

```bash
scripts/check-release-consistency.sh --require-local-artifact
scripts/check-release-artifacts.sh .build/release
```

The gates compare the app's release metadata with `latest.json`, public release
copy, artifact state, and local site links. Once artifacts exist, they also
verify the DMG and AI ZIP against their checksum sidecars, inspect package
inventory and permissions, and require clean source provenance. These local
commands do not publish the site.

The AI ZIP manifest must name the candidate repository's current Git `HEAD`,
declare `sourceTree: clean`, and contain the exact skill files from that commit.
Dirty-worktree diagnostic mode is not valid publication evidence.

The public website inventory is:

- `.nojekyll`
- `404.html`
- `CNAME`
- `README.md`
- `ai.html`
- `assets/library-synthetic.png`
- `assets/listenara-icon.png`
- `assets/recorder-idle.png`
- `download.html`
- `index.html`
- `install.html`
- `latest.json`
- `privacy.html`
- `releases.html`
- `robots.txt`
- `sitemap.xml`
- `stats.js`
- `styles.css`
- `support.html`
- `terms.html`

Published release history lists builds customers could download. Public entries
lead with the marketing version and release date, show the build as secondary
support metadata, and group notes under `New`, `Improved`, and `Fixed` when
those groups apply.

Export the exact release only after the manifest is `published` and all
artifact gates pass:

```bash
scripts/export-public-site.sh /path/to/listenara.com
```

The exporter has one current-candidate workflow. It requires clean source,
verifies the exact local DMG/checksum and AI ZIP/checksum, stages only the
allowlisted site files, and refuses an unsafe or dirty destination.

Then review the destination before publishing:

```bash
cd ../listenara.com
git status --short
```

## Porkbun DNS

The current Porkbun DNS uses these records:

```text
Type   Host   Answer
A      @      185.199.108.153
A      @      185.199.109.153
A      @      185.199.110.153
A      @      185.199.111.153
CNAME  www    avenrow.github.io
```

Optional IPv6 records:

```text
Type   Host   Answer
AAAA   @      2606:50c0:8000::153
AAAA   @      2606:50c0:8001::153
AAAA   @      2606:50c0:8002::153
AAAA   @      2606:50c0:8003::153
```

## Published Release Assets

Build 10 ships with these four verified assets:

- `Listenara-v1.0.4-b10.dmg`
- `Listenara-v1.0.4-b10.dmg.sha256`
- `Listenara-v1.0.4-b10-ai-skills.zip`
- `Listenara-v1.0.4-b10-ai-skills.zip.sha256`

Public export requires those exact artifacts to pass verification and the
published release date to be recorded.

The app source, payment Worker source, signing keys, customer information,
transcripts, saved sessions, and local build files are not part of the public
website repository. The payment, licensing, delivery, and dashboard Worker
has a separate release process.
