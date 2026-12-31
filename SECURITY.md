# Security policy

## Supported versions

The `master` branch is supported. Security fixes are applied to the default branch; there are no long-term support release lines.

## Reporting a vulnerability

Do not disclose security vulnerabilities in public GitHub issues.

Please report privately through GitHub's private security advisory workflow for
this repository when available, or contact the maintainer through the channels
listed on <https://github.com/hieudoanm>.

Include reproduction steps, affected versions or commits, platform details, and
any relevant logs with secrets and personal data removed.

## Security posture

This is a static content site/repository with a minimal attack surface:

- no server-side components or user accounts;
- no analytics or tracking beyond what the hosting platform provides;
- content is generated at build time and served as static files.

## Sensitive areas

Extra review is required for changes involving:

- dependency updates (the main supply-chain exposure);
- embedded third-party scripts, iframes or external media;
- any user-supplied or scraped data that is rendered into pages (XSS);
- CI/CD workflow permissions and secrets.
