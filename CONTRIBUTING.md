# Contributing

Thanks for your interest in the Spiral marketing site.

## Development setup

Requires Node.js 22.

```sh
npm ci
npm run dev        # local development server
npm run check      # astro check — must pass with 0 errors
npm run build      # production build into dist/
```

## Pull requests

- This site is maintainer-built while Spiral is in its foundation phase. Docs corrections and focused fixes are welcome by pull request. Engine code follows the engine repository's contributor gate, reviewed at maintainer pace; its CONTRIBUTING.md has the details.
- Keep changes focused; one concern per pull request.
- `npm run check` and `npm run build` must pass (CI enforces both).
- Site claims bind to measured engine results via receipt links — see
  `PRODUCT.md`. Don't add figures that have no receipt.
- By contributing, you agree your contributions are licensed under the
  Mozilla Public License 2.0 (see `LICENSE`).

## Reporting bugs

Use the bug report template under Issues. For security vulnerabilities,
follow `SECURITY.md` instead — do not open a public issue.
