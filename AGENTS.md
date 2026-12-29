# Danielle's Blog

## Deployment
Deploys to Cloudflare Pages automatically from the main branch.

## Post URLs
`slug` frontmatter sets a post's URL, even though it isn't in the content schema. Without it, the filename does. Don't remove or change a slug, or rename a post without one, since that breaks the published URL.

## Dependencies
Installing dependencies on macOS can drop Linux-only optional packages from `package-lock.json`. If Linux `npm ci` fails with `Missing: ... from lock file`, regenerate the lockfile in Linux:

```bash
docker run --rm -v "$PWD":/app -w /app node:26 npm install --package-lock-only
```

CI uses `npm ci` and does not repair the lockfile.

## Links
- External links in blog posts must open in a new tab.
- Use HTML anchors with `target="_blank"` and `rel="noopener noreferrer"` for external links.
- Use standard Markdown links for internal links, which open in the same tab.

## Images
- Store in `public/assets/` with kebab-case names
- Keep under 200KB and at most 1200px wide
