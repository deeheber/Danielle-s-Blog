---
name: blog-distribute
description: Explicitly start or resume cleanup, production checks and optional distribution for a specific blog article PR after merge, or rehearse the workflow in a dry run.
disable-model-invocation: true
---

# Blog post follow-up

Run only on explicit invocation. Respect the requested scope. On resume, check live state before repeating work.

**Dry runs are read-only.** Describe cleanup without fetching or changing Git refs. Avoid autosaves, queue changes and other writes. Report proposed actions and anything unverified.

Only when explicitly asked to simulate a merge or deployment, continue the rehearsal past the corresponding checkpoint. Verify the actual PR, repository, branches, head SHA and diff. For an unmerged PR, use the PR head for article and site details. Report live results separately from assumptions, including failed checks. Never count simulated steps as completed or approved.

## Confirm and clean up

1. Match the PR number and repository to the local remote. Verify merged status, base and head repositories and branches, final head SHA, merge result SHA and article diff. Stop on mismatches or missing proof. Never merge or deploy.
2. Check the current branch, local refs and working tree. Stop on an unrelated checkout or dirty tree. List staged, unstaged and untracked paths. Never hide changes, stash or reset. If the local feature exists, verify its name, provenance and exact PR head SHA. Stop on ambiguity, a moved tip or commits outside the PR.
3. Verify the base upstream, fetch and confirm the remote base contains the merge result. Stop on divergence or unexpected local base commits. Switch to the base if needed, pull with `--ff-only` and verify the merge result is present.
4. Recheck cleanliness and refs. Skip deletion if the feature is absent. Delete only the verified local feature, never a base, remote branch or branch checked out elsewhere. Use `git branch -d` if the base contains the feature tip. For a confirmed squash or rebase without that ancestry, use `git branch -D` only if the tip still matches the PR head and the updated base contains the verified merge result. Stop on unexplained failures. Verify final branch, tip and feature absence.

## Verify production

Find the article in the PR diff under `src/content/blog`. From the current base, resolve `blog/{slug}/` using the frontmatter slug and `SITE.website` in `src/config.ts`.

- GET the public page, follow redirects and verify the final URL, successful HTML response, article body, H1, title (`title | SITE.title`) and rendered canonical. Resolve conflicting `canonicalURL` overrides before distribution.
- GET the actual `og:image` and any distinct `twitter:image` from the HTML. Verify public success, image content type and decodable, nonempty bytes.

If Cloudflare Pages is pending or verification fails, hold distribution until fresh checks pass. Report evidence and flag scheduled posts at risk. Changing them requires separate approval. Local preparation may continue.

## Choices and approval

On resume, reuse the latest choices in this conversation for the same PR and scope, including destinations, who schedules each post and timing. Ask only for missing decisions. Choices do not authorize writes. Each group independently allows all, any subset or none.

- Cross-post to DEV.to or AWS Builder Center?
- Share on Bluesky, LinkedIn or Threads? Which will the user schedule and which should go through Buffer? Ask for missing dates only for delegated posts.

Before any shared write, including autosaves, publication, scheduling and PR edits, show the exact content or diff, action, destination, account, links, media, metadata and applicable times. Get explicit approval for those items. Batch previews are fine. Reconfirm changes. A checklist grants no permission.

Let the user sign in when needed, then complete and verify approved work. Check uncertain outcomes before retrying. Leave unresolved items pending and continue independent tasks. Follow the local voice profile and public writing rules for new copy.

## Cross-post

Prefer the built-in browser for both DEV.to and AWS Builder Center. Reuse the intended account’s session or ask the user to sign in. If access fails, mark drafts unverified.

Check each selected account’s published articles and drafts by original URL, title and content. Reuse matches and resolve ambiguity before creating anything. Adapt formatting, links and images for each destination.

**DEV.to** Check `/rss.xml` and the signed-in dashboard. Verify the original canonical before publishing.

- RSS import can take hours to a day. Keep missing imports pending. Recheck drafts and published posts on resume and immediately before any explicitly requested manual fallback.
- If the article is in the feed and confirmed absent from drafts and published posts, offer a one-time recheck unless already answered or scheduled. Confirm date, time, zone, reporting location, session or device requirements and signed-in access. Never set automatic reminders. Check for duplicates and schedule only with explicit approval. Verify the schedule.
- Give the task standalone, read-only instructions with the title and original URL. Check published copies and signed-in drafts using the built-in browser when available. Report results, canonical status and any unverified access. Never publish, edit, rerun cleanup or reschedule. A missed or unavailable check leaves DEV pending.

**AWS Builder Center** Inspect the editor for canonical support. Set the original if supported. Otherwise disclose the limitation before approval and propose a visible original link. A link alone does not establish canonical metadata.

Verify each published copy’s public URL, content, links, images and rendered canonical back to the original. Record missing, incorrect or unverifiable canonicals separately. Keep moderation and publication delays pending.

## Social

Find supplied drafts, including untracked files outside the blog when directed. Match by article and channel. Draft missing copy as needed. Preserve local files unless the user explicitly requests removal of specific drafts. Hand over final copy for self-scheduling.

For delegated posts, use Buffer MCP. If unavailable, leave scheduling pending and provide copy and times. Verify profiles and inspect scheduled, pending and sent posts for duplicate text, URLs and conflicts. Preserve requested dates, times and time zones.

When given a date without a time, propose the first available future slot on that date from the channel’s active Buffer schedule. Use the channel’s time zone unless the user specifies another. If no slot is verifiable or timing is ambiguous, past or conflicting, ask before changing dates or times. Show the local date, time, zone and UTC offset for approval.

Recheck the queue before writing. Never move other posts. Verify each saved post’s profile, text, link, media, scheduled status and instant. Record IDs or links.

## Close out

For PR checklist edits, preview only confirmed checkbox changes against the latest body. Leave partial, skipped and unverified tasks unchecked. After approval, recheck for concurrent edits, apply only the approved diff and verify by reading back.

Report **done**, **skipped** and **pending** with evidence, limitations, checklist status and next steps for pending work. Distinguish user-managed tasks from verified completion.
