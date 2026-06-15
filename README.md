# Listenara Website

Static GitHub Pages site for `https://listenara.com`.

## Current Status

- Public website repo: `Avenrow/listenara.com`.
- Custom domain: `listenara.com` is configured in GitHub Pages.
- Porkbun DNS: apex `A` records and `www` CNAME are pointed to GitHub Pages.
- HTTPS: `https://listenara.com` is serving from GitHub Pages with HTTPS enforcement.
- HTTP: `http://listenara.com` redirects to HTTPS.
- Current public app release: `Listenara v1.0.0 (1)`.

## Publish Source

Recommended setup:

- Keep the Listenara app source private.
- Create a separate public website repository, for example `Avenrow/listenara.com`.
- Copy only this `site/` folder's contents into that public repository.

The folder includes:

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

From the private app repo, export only the public website files:

```bash
scripts/export-public-site.sh ../listenara.com
```

Then review the destination before publishing:

```bash
cd ../listenara.com
git status --short
```

## Porkbun DNS

The current Porkbun DNS should use records like this:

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

HTTPS enforcement is enabled in GitHub Pages.

## Release Assets

The latest release is published from GitHub Releases and referenced by
`latest.json` and `download.html`.

- `Listenara-v1.0.0-b1.dmg`
- `Listenara-v1.0.0-b1.dmg.sha256`
- `Listenara-v1.0.0-ai-skills.zip`

The app source, payment worker source, signing keys, transcripts, saved sessions,
and local build files are not part of this public website repository.
