# Danielle's Blog

## Deployment
Deploys to Cloudflare Pages automatically from the main branch.

## Post URLs
`slug` frontmatter sets a post's URL. Don't change the slug of a published post without a redirect in `public/_redirects`, or give two posts the same one.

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
