# Listenara Website

Static GitHub Pages site for `https://listenara.com`.

## Current Status

- Public website repo: `Avenrow/listenara.com`.
- Custom domain: `listenara.com` is configured in GitHub Pages.
- Porkbun DNS: apex `A` records and the `www` CNAME point to GitHub Pages.
- HTTPS: `https://listenara.com` is served with HTTPS enforcement.
- HTTP: `http://listenara.com` redirects to HTTPS.
- Current release: `Listenara v1.0.0 (6)`, published on 2026-08-20.
- The DMG, checksum, and AI skills controls use the exact verified Build 6
  release URLs.
- The verified DMG SHA-256 is
  `5c0ca940f553dd49d4abcd13c3391fe8a64c613a1339d6edb7827167e6416237`.

## Publish Source

- Keep the Listenara app source private.
- Maintain the separate public website repository at `Avenrow/listenara.com`.
- Copy only this `site/` folder's allowlisted contents into that repository.

Before exporting, run the deterministic local release gates:

```bash
scripts/check-release-consistency.sh --require-artifact
scripts/check-release-artifacts.sh .build/release
```

The gates compare the app's release metadata with `latest.json`, public release
copy, artifact URLs, and local site links. They also verify the DMG and AI ZIP
against their checksum sidecars, inspect the app bundle and package inventory,
and require clean source provenance. Neither command makes a network request.

The AI ZIP manifest must name the candidate repository's current Git `HEAD`,
declare `sourceTree: clean`, and contain the exact skill files from that commit.
Dirty-worktree diagnostic mode is not valid publication evidence.

The public website inventory is:

- `CNAME` with `listenara.com`
- `.nojekyll`
- `index.html`
- `privacy.html`
- `ai.html`
- `support.html`
- `install.html`
- `terms.html`
- `download.html`
- `releases.html`
- `latest.json`
- `404.html`
- `assets/listenara-icon.png`

Export only the verified public files:

```bash
scripts/export-public-site.sh ../listenara.com
```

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

## Release Assets

The current release uses these four GitHub Release assets:

- `Listenara-v1.0.0-b6.dmg`
- `Listenara-v1.0.0-b6.dmg.sha256`
- `Listenara-v1.0.0-b6-ai-skills.zip`
- `Listenara-v1.0.0-b6-ai-skills.zip.sha256`

The app source, payment Worker source, signing keys, customer information,
transcripts, saved sessions, and local build files are not part of the public
website repository.
