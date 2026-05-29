# Qian Qian Wang Career Profile

Static bilingual career profile site for `jessiewangqq/career-profile`.

## Structure

- `index.html` - default career overview page.
- `styles.css` - responsive visual design.
- `script.js` - section interaction.
- `assets/hero-terminal-network.png` - generated hero image for terminal/payment/IoT positioning.

## Version Plan

This repository is named for a broader career profile so it can later host multiple resume variants for different target roles.

Planned paths:

```text
/
/client/
/ai-solutions/
/medical-rd/
```

Suggested positioning:

- `/` - overall career profile and public landing page.
- `/client/` - client, Android, IoT terminal, SDK, NFC, and camera application roles.
- `/ai-solutions/` - AI technical solution and implementation roles.
- `/medical-rd/` - medical R&D and healthcare technology roles.

## GitHub Pages

Current GitHub repository:

```text
https://github.com/jessiewangqq/career-profile
```

Push this folder to the repository's `main` branch, then enable GitHub Pages from the repository settings.

Because this repository is not named `jessiewangqq.github.io`, GitHub Pages serves it as a project site:

```text
https://jessiewangqq.github.io/career-profile/
```

If you want the cleaner user-site URL `https://jessiewangqq.github.io`, rename or create the repository as `jessiewangqq.github.io`.

## Domestic Access Plan

GitHub and `github.io` can be unstable from mainland China, so keep the same static files deployable to a domestic-friendly host.

Recommended options:

1. Tencent Cloud EdgeOne Pages
   - Suitable for a portfolio site.
   - Can deploy static files by Git import or direct upload.
   - Provides edge delivery and a preview URL after deployment.

2. Alibaba Cloud OSS Static Website Hosting
   - Suitable if you want an Alibaba Cloud based deployment.
   - Upload `index.html`, `styles.css`, `script.js`, and `assets/`.
   - If the bucket is in mainland China and you bind a custom domain, the domain needs ICP filing.

Do not use Gitee Pages as the primary fallback unless you confirm the service status first; its official help pages currently mark Pages as offline.

Avoid depending on external fonts, trackers, or CDN libraries. This site is intentionally self-contained for better domestic loading.

## Content To Confirm

- Chinese legal name, if it should appear in Chinese characters.
- Exact Alibaba years.
- Public email or contact form target.
- LinkedIn or other professional links.
- Whether to include WeChat QR code.
