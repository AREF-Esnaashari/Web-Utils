# Security Policy

## Supported versions

Web Utils is a continuously deployed website. Only the live site at [webutils.site](https://webutils.site) and the `main` branch are supported. Fixes ship to production as soon as they're merged.

The browser and editor extensions in [`extension/`](../extension) are supported at their latest release.

## Reporting a vulnerability

**Please don't report security problems in public issues, discussions or pull requests.**

Report privately through GitHub: **[Security → Report a vulnerability](https://github.com/nishanth-kj/Web-Utils/security/advisories/new)**.

Include:

- the affected page, tool or extension, and the URL if there is one
- steps to reproduce, or a proof of concept
- the impact: what an attacker could do, and to whom
- your browser and operating system, if relevant

You'll get an acknowledgement within **3 days** and a status update within **7 days**. Once a fix ships, you'll be credited in the advisory if you'd like to be.

## Scope

Web Utils processes everything in the browser, so the reports that matter most are:

- user input, files or keys leaving the browser
- script injection through tool input or previews (HTML, SVG and Markdown previews are sandboxed, so escapes from that sandbox are in scope)
- the MCP endpoint at `/mcp` (`workers/index.ts`) and the extensions in `extension/`
- supply-chain problems in the build or the published extensions

Out of scope: findings that need a compromised device or browser, missing security headers with no demonstrated impact, rate limiting on static pages, and reports produced only by automated scanners.
