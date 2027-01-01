---
name: blog-distribute
description: Verify a merged blog article in production and optionally cross-post it or schedule existing social drafts through Buffer.
disable-model-invocation: true
---

# Distribute a blog post

Run only when explicitly invoked. Stay within scope. On resume, use the latest PR checklist to find pending work. Verify live state before retrying. Revisit completed destinations only on request.

## Verify production

Use the supplied PR or infer it from context. Ask if unclear. Confirm it merged in this repo and find the article under `src/content/blog` in the diff.

Read the article's frontmatter slug and `SITE.website` in `src/config.ts` from the PR merge commit. Resolve `blog/{slug}/` against `SITE.website`.

- GET the public page and follow redirects. Verify the final URL, successful HTML response, article body, H1, title (`title | SITE.title`) and rendered canonical. Resolve conflicting `canonicalURL` overrides.
- GET the page's `og:image` and any distinct `twitter:image` publicly. Verify each request succeeds with an image content type and decodable, nonempty bytes.

If Cloudflare Pages is pending or verification fails, report why. Hold distribution until fresh checks pass. Local preparation can continue. Flag scheduled posts at risk. Changes require separate approval.

## Choices and approval

Reuse this conversation's latest choices for the same PR and scope. Ask only what's missing. Allow any subset, including none, in each group.

- Cross-post to DEV.to or AWS Builder Center?
- Schedule Bluesky, LinkedIn or Threads posts through Buffer?

Before any shared write, including autosaves, publishing, scheduling and PR edits, show the action, destination, account, exact content or diff, links, media, metadata and applicable times. Get explicit approval, individually or in batches. Reconfirm changes. Choices and checklists don't authorize writes.

Let the user sign in as needed. Complete and verify approved work. Check uncertain outcomes before retrying. Leave unresolved tasks pending and continue independent work. Follow the local voice profile and public writing rules for new copy.

## Cross-post

Prefer the built-in browser and reuse the intended account's session. Mark inaccessible drafts unverified.

Check each selected account for published articles and drafts by original URL, title and content. Reuse matches and resolve ambiguity before creating anything. Adapt formatting, links and images per destination.

Set and verify the original blog URL as canonical before publishing. If you can't verify it, stop that cross-post and tell the user.

- **AWS Builder Center** Find the canonical field under **More options** at the bottom of the editor.
- **DEV.to** Look for the article in `/rss.xml` and check [Feed Imports](https://dev.to/dashboard/feed_imports) for feed health, last fetch and results. Imports can take hours to a day. If the draft is missing, report the status and wait until the next invocation to recheck the feed, drafts and published posts. Create a manual copy only on explicit request after a fresh duplicate check.

  Compare the rendered draft with the original, including headings, emphasis, links and images. Verify `canonical_url` in the frontmatter and check imported tags. Suggest up to four tags based on the article and its blog tags. Show the preview, differences, suggested tags and canonical URL together for approval.

Keep posts awaiting publication or moderation pending. Once live, verify the public URL, content, links, images and rendered canonical. Report missing, incorrect or unverifiable canonicals and leave those posts pending.

## Social

Use drafts the user supplies, even if committed or outside the repo. For remaining channels, look for uncommitted drafts for this article. Ask the user for missing or incomplete copy. Write or revise it only on explicit request.

Use Buffer MCP exclusively. If unavailable, tell the user and leave scheduling pending. Verify profiles and check scheduled, pending and sent posts for duplicate text, URLs and timing conflicts.

Honor supplied dates, times and zones. Ask for missing dates. Without a time, propose the first available future slot that day on the channel's active schedule. Default to the channel's time zone.

Ask about past, ambiguous, conflicting or unverifiable slots. Show the local date, time, zone and UTC offset for approval.

Recheck the queue before scheduling. Never move other posts. Verify each post's profile, text, link, media, scheduled status and exact time. Record IDs or links.

## Close out

Preview a diff of the latest PR checklist covering only verified completions. Link each new cross-post to its verified public URL. After approval, check for concurrent edits, apply only the approved diff and verify the result.

Offer to delete an untracked draft only if it contains nothing else and you've verified Buffer scheduled every post in it. Buffer drafts don't count. Show the exact path. Delete only with explicit approval for that file and only if unchanged since review.

When both are ready, ask once and let the user approve the checklist update, draft deletion or both.

Report **done**, **skipped** and **pending** with evidence, limitations, checklist status and next steps for pending work.
