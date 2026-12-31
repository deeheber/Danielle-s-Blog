# Danielle's Blog

[My blog](https://danielleheberling.xyz/), built with Astro and React.

## Contributing

PRs welcome, especially if you spot my typos! Feel free to open a PR for a broken link, an accessibility fix or a bug. For larger changes, please [open an issue](https://github.com/deeheber/Danielle-s-Blog/issues/new) first so we can talk it through.

See [Editing content](#editing-content) for where to make changes and [Checks](#checks) for how to test them.

Found a security issue? Please [report it privately](SECURITY.md).

## Local development

Use the Node.js version in [.nvmrc](.nvmrc).

```bash
npm ci
npm run dev
```

Open http://localhost:4321/.

## Editing content

| What                                | Where                                   |
| ----------------------------------- | --------------------------------------- |
| Blog posts                          | `src/content/blog/`                     |
| Projects                            | `src/content/projects/`                 |
| About and AI pages                  | `src/pages/about.md`, `src/pages/ai.md` |
| Talks                               | `src/data/speakingData.json`            |
| Site metadata, social links, locale | `src/config.ts`                         |

Frontmatter fields are defined in `src/content.config.ts`. Before changing a slug, read [post URLs](AGENTS.md#post-urls).

Images go in `public/assets/` ([limits](AGENTS.md#images)). Run `npm run compress-images` after adding one (macOS only).

## Checks

```bash
npm run format:check
npm run lint:check
npm run build
```

`build` also type checks, and writes to `dist/`. Run `npm run preview` to serve it. To fix problems, `npm run format` and `npm run lint` edit files in place.

### E2E tests

Install Chromium once, and again after updating Playwright:

```bash
npx playwright install chromium
```

Then run the tests. This builds the site and starts a preview server:

```bash
npm run test:e2e
```

Stop anything already on port 4321 first, or the tests will use it. For the interactive runner, use `npm run test:e2e:ui`.

## Deployment

Cloudflare Pages does the deploying:

- `main` goes to production.
- Other branches get a preview deploy, behind Cloudflare Access.

Pull requests to `main` run format, lint, build and local E2E checks.

### Test a preview

1. Push your branch and wait for the **Cloudflare Pages** check to pass.
2. Run the **E2E Cloudflare Preview** workflow on that branch, from GitHub Actions or with:

```bash
gh workflow run e2e-cloudflare-preview.yml --ref <branch>
```

The result shows up in the pull request's checks.

### Renew the Access token

The preview workflow uses a Cloudflare Access service token that expires after one year.

1. Create a new token in Cloudflare Zero Trust.
2. Add it to the Access policy.
3. Update the `CF_ACCESS_CLIENT_ID` and `CF_ACCESS_CLIENT_SECRET` repository secrets.
4. Delete the old token.

## Dependencies

If `npm ci` works locally but fails on Linux, see [AGENTS.md](AGENTS.md#dependencies).

## License and reuse

The site code and my original code examples are available under the [MIT License](LICENSE).

The footer's RSS icon is adapted from [Font Awesome Free](https://github.com/FortAwesome/Font-Awesome/blob/6.5.2/svgs/solid/rss.svg) (Copyright 2024 Fonticons, Inc.), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Please [email me using the link in the blog footer](https://danielleheberling.xyz/) for permission before republishing a full post or publishing a translation, even if you credit me.

Unless otherwise noted, I reserve all rights to my original writing, images and diagrams first published on or after December 30, 2026. Existing permissions and third-party licenses still apply.
