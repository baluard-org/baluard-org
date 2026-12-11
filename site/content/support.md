+++
title = "Baluard Support"
description = "Get help with Baluard: desktop app, browser extension, mobile, and CLI. Contact, debug logs, and where to report security issues."
template = "page.html"
slug = "support"
path = "support"
+++

# Baluard support

Effective date: November 3, 2026

One page for every Baluard product: the desktop app, the browser extension, the mobile app, and the command line tool. Start here.

## Contact us

Email [support@baluard.app](mailto:support@baluard.app). One mailbox covers every product. Please tell us three things: the product (desktop, extension, mobile, or CLI), your operating system, and the Baluard version, which you can find in the app settings or with `baluard --version`. If a bug is hard to describe, attach the log file; logs never contain vault data or keys (see "Debug logs" below for where they live).

We read every message. Baluard is a small independent project, so please allow a few days for a reply.

Two faster channels exist beside email. Not sure whether a behavior is a bug? Ask in [GitHub Discussions](https://github.com/baluard-org/baluard/discussions) — no forms to fill, and the developers read it. Once a bug is confirmed and reproducible, open an [issue](https://github.com/baluard-org/baluard/issues) so it lands straight in the fix queue. To swap tips, setups, and feedback with other users, join the community at [r/Baluard](https://www.reddit.com/r/Baluard/). Keep anything private (accounts, vault details, security) out of all three and use email instead.

## Command line

- `baluard --help` lists every command with its options
- The [documentation site](https://docs.baluard.app) covers installation, syncing, and moving from other password managers
- The [source repository](https://github.com/baluard-org/baluard) carries the architecture and design records

## Sync and git providers

- Sync setup and troubleshooting live in the [documentation](https://docs.baluard.app/sync/syncing-your-vault/)
- When two devices edit the same entry, the app shows a conflict panel. Your data is never lost: both versions stay available until you pick one or keep both

## Debug logs

When something breaks, the logs usually tell us why. Baluard writes them to a local folder on your machine:

- Linux: `$XDG_STATE_HOME/baluard/` (usually `~/.local/state/baluard/`)
- macOS: `~/Library/Logs/baluard/`
- Windows: `%LOCALAPPDATA%\baluard\logs\`

Logs record routing and error details, never vault contents or keys. Run the desktop app with the environment variable `BALUARD_DEBUG=1` set to capture full detail before sending them.

## Security issues

Please do not report vulnerabilities to the support mailbox. Use the private process in [SECURITY.md](https://github.com/baluard-org/baluard/blob/main/SECURITY.md) so we can fix the issue before any public detail. The full security model, including what a sync host can and cannot see, is in the [security white paper](/security/).

## Free software

Baluard is free software under GPL-3.0-or-later. There is no company behind a support contract, no telemetry funding the project, and no account to manage. The support mailbox and the public issue tracker are the whole support surface, and both are read by the people who write the code.
