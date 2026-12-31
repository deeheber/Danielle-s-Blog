---
name: blog-distribute
description: Verify a merged blog article in production and optionally cross-post it or schedule existing social drafts through Buffer.
disable-model-invocation: true
---

# Distribute a blog post

Run only on explicit invocation. Respect the requested scope. On resume, check live state before repeating work.

## Verify production

Use the supplied PR or infer it from the conversation. Ask only if unclear. Confirm the PR belongs to this repo and has merged before proceeding. Identify the article in the PR diff under `src/content/blog`.

From the current base, resolve `blog/{slug}/` using the frontmatter slug and `SITE.website` in `src/config.ts`.

- GET the public page, follow redirects and verify the final URL, successful HTML response, article body, H1, title (`title | SITE.title`) and rendered canonical. Resolve conflicting `canonicalURL` overrides before distribution.
- GET the actual `og:image` and any distinct `twitter:image` from the HTML. Verify public success, image content type and decodable, nonempty bytes.

If Cloudflare Pages is pending or verification fails, hold distribution until fresh checks pass. Report evidence and flag scheduled posts at risk. Changing them requires separate approval. Local preparation may continue.

## Choices and approval

Reuse this conversation’s latest choices for the same PR and scope. Ask only for missing decisions. The user can select any subset, including none, independently for each group.

- Cross-post to DEV.to or AWS Builder Center?
- Schedule Bluesky, LinkedIn or Threads posts through Buffer?

Before any shared write, including autosaves, publication, scheduling and PR edits, show the exact content or diff, action, destination, account, links, media, metadata and applicable times. Get explicit approval for those items. Batch previews are fine. Reconfirm changes. Neither choices nor checklists authorize writes.

Let the user sign in when needed, then complete and verify approved work. Check uncertain outcomes before retrying. Leave unresolved items pending and continue independent tasks. Follow the local voice profile and public writing rules for new copy.

## Cross-post

Prefer the built-in browser for DEV.to and AWS Builder Center. Reuse the intended account’s session. Mark inaccessible drafts unverified.

Check each selected account’s published articles and drafts by original URL, title and content. Reuse matches and resolve ambiguity before creating anything. Adapt formatting, links and images for each destination.

Set and verify the original blog URL as canonical before publishing every cross-post. On AWS Builder Center, look under **More options** at the bottom of the editor. If the field is missing, inaccessible or cannot be verified, stop that cross-post and tell the user.

**DEV.to** Check `/rss.xml` and the signed-in dashboard. RSS import can take hours to a day. If the import is missing, leave DEV.to pending and continue other tasks. Wait for the user to invoke the skill again to check the feed, drafts and published posts. Only use a manual fallback on explicit request, checking for duplicates immediately beforehand.

Verify each published copy’s public URL, content, links, images and rendered canonical. If the canonical is missing, incorrect or unverifiable, alert the user and leave that cross-post pending. Keep moderation and publication delays pending.

## Social

Locate the article’s uncommitted social drafts, including any outside path mentioned in the conversation. Match each selected channel to its draft. If copy is missing or incomplete, ask the user to create or supply it. Never generate or rewrite social copy unless explicitly requested.

Schedule only through Buffer MCP. If unavailable, tell the user and leave scheduling pending. Verify profiles and inspect scheduled, pending and sent posts for duplicate text, URLs and conflicts. Honor supplied dates, times and time zones. Ask for missing dates.

If only a date is given, propose that day’s first available future slot on the channel’s active Buffer schedule. Default to the channel’s time zone. Ask if no slot can be verified or the timing is past, ambiguous or conflicting. Show local date, time, zone and UTC offset for approval.

Recheck the queue before writing. Never move other posts. Verify each saved post’s profile, text, link, media, scheduled status and instant. Record IDs or links.

## Close out

For PR checklist edits, preview only confirmed checkbox changes against the latest body. Leave partial, skipped and unverified tasks unchecked. After approval, recheck for concurrent edits, apply only the approved diff and verify by reading back.

Offer to delete a local draft file only after verifying every post in it was scheduled through Buffer. Keep files containing other material, unscheduled posts or draft-only Buffer entries. Show the exact path and get explicit confirmation before deleting. Preserve the file if it changes after review.

Report **done**, **skipped** and **pending** with evidence, limitations, checklist status and next steps for pending work.
